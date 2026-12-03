import {CalendarIcon} from '@sanity/icons/Calendar'
import {defineArrayMember, defineField, defineType} from 'sanity'

import {formatSpeeldata, isDonderdag, isVoorbij} from '../../lib/speeldata'
import {SpelersChecklistInput} from '../components/SpelersChecklistInput'

export const voorstelling = defineType({
  name: 'voorstelling',
  title: 'Voorstelling',
  type: 'document',
  icon: CalendarIcon,
  fieldsets: [
    {
      name: 'uitverkocht',
      title: 'Uitverkocht',
      description: 'Vink een dag aan zodra die voorstelling uitverkocht is. Op de website verschijnt dan "Uitverkocht" bij die dag.',
      options: {columns: 3},
    },
  ],
  fields: [
    defineField({
      name: 'titel',
      title: 'Titel',
      type: 'string',
      validation: (rule) => rule.required().error('Vul de titel van het stuk in.'),
    }),
    defineField({
      name: 'slug',
      title: 'Webadres',
      type: 'slug',
      description: 'Wordt het adres van de pagina, bv. /voorstellingen/de-vrek. Klik op "Genereer".',
      options: {source: 'titel', maxLength: 96},
      validation: (rule) => rule.required().error('Klik op "Genereer" om een webadres te maken.'),
    }),
    defineField({
      name: 'eersteSpeeldag',
      title: 'Eerste speeldag (donderdag)',
      type: 'date',
      description:
        'Kies de donderdag van de eerste voorstelling. Vrijdag en zaterdag worden automatisch toegevoegd. ' +
        'Ligt deze datum in het verleden, dan komt het stuk automatisch in het archief.',
      options: {dateFormat: 'dddd D MMMM YYYY'},
      validation: (rule) =>
        rule
          .required()
          .error('Kies de eerste speeldag.')
          .custom((datum) => {
            if (!datum) return true
            return isDonderdag(datum) || 'Deze datum is geen donderdag. Kies de donderdag van de eerste voorstelling.'
          }),
    }),
    defineField({
      name: 'uitverkochtDonderdag',
      title: 'Donderdag',
      type: 'boolean',
      fieldset: 'uitverkocht',
      initialValue: false,
      options: {layout: 'checkbox'},
    }),
    defineField({
      name: 'uitverkochtVrijdag',
      title: 'Vrijdag',
      type: 'boolean',
      fieldset: 'uitverkocht',
      initialValue: false,
      options: {layout: 'checkbox'},
    }),
    defineField({
      name: 'uitverkochtZaterdag',
      title: 'Zaterdag',
      type: 'boolean',
      fieldset: 'uitverkocht',
      initialValue: false,
      options: {layout: 'checkbox'},
    }),
    defineField({
      name: 'aanvangsuur',
      title: 'Aanvangsuur',
      type: 'string',
      description: 'Bijvoorbeeld 20:00. Geldt voor alle drie de dagen.',
      initialValue: '20:00',
      validation: (rule) =>
        rule.regex(/^([01]?\d|2[0-3])[:.u]\d{2}$/, {name: 'uur'}).error('Schrijf het uur als 20:00.'),
    }),
    defineField({
      name: 'locatie',
      title: 'Locatie',
      type: 'string',
      initialValue: 'Cultuurcentrum Scharpoord, Knokke-Heist',
    }),
    defineField({
      name: 'genre',
      title: 'Genre',
      type: 'string',
      description: 'Bijvoorbeeld Komedie, Spannende komedie, Drama of Klucht.',
    }),
    defineField({
      name: 'regisseur',
      title: 'Regisseur',
      type: 'string',
    }),
    defineField({
      name: 'schrijver',
      title: 'Schrijver van het stuk',
      type: 'string',
    }),
    defineField({
      name: 'intro',
      title: 'Introtekst',
      type: 'array',
      description: 'Korte tekst over het stuk. Je kan woorden vet of schuin zetten en links toevoegen.',
      of: [
        defineArrayMember({
          type: 'block',
          styles: [{title: 'Gewoon', value: 'normal'}],
          lists: [],
          marks: {
            decorators: [
              {title: 'Vet', value: 'strong'},
              {title: 'Schuin', value: 'em'},
            ],
            annotations: [
              {
                name: 'link',
                type: 'object',
                title: 'Link',
                fields: [
                  defineField({
                    name: 'href',
                    title: 'Webadres',
                    type: 'url',
                    validation: (rule) => rule.uri({scheme: ['http', 'https', 'mailto']}),
                  }),
                ],
              },
            ],
          },
        }),
      ],
    }),
    defineField({
      name: 'ticketLink',
      title: 'Link naar tickets',
      type: 'url',
      description:
        'De link naar de externe ticketsite. Deze verschijnt ook als knop "Tickets" bovenaan de website ' +
        'zolang dit de eerstvolgende voorstelling is. Niet nodig voor oude stukken.',
      validation: (rule) => rule.uri({scheme: ['http', 'https']}).error('Dit is geen geldige link.'),
    }),
    defineField({
      name: 'poster',
      title: 'Poster (A3)',
      type: 'image',
      description: 'Upload de affiche (staand, A3-verhouding). Een JPG of PNG van minstens 1200 pixels breed is ideaal.',
      options: {hotspot: true},
      fields: [
        defineField({
          name: 'alt',
          title: 'Korte beschrijving (voor blinden en slechtzienden)',
          type: 'string',
        }),
      ],
      validation: (rule) => rule.required().warning('Zonder poster ziet de voorstelling er wat leeg uit.'),
    }),
    defineField({
      name: 'fotos',
      title: "Foto's",
      type: 'array',
      description:
        "Sleep meerdere foto's tegelijk in dit vak om ze allemaal in één keer op te laden. " +
        'Je kan de volgorde aanpassen door ze te verslepen.',
      options: {layout: 'grid'},
      of: [
        defineArrayMember({
          type: 'image',
          options: {hotspot: true},
          fields: [
            defineField({name: 'onderschrift', title: 'Onderschrift', type: 'string'}),
            defineField({name: 'fotograaf', title: 'Fotograaf', type: 'string'}),
          ],
        }),
      ],
    }),
    defineField({
      name: 'spelers',
      title: 'Spelers',
      type: 'array',
      description: 'Vink de leden aan die meespelen in dit stuk. Vul eventueel hun rol in.',
      of: [
        defineArrayMember({
          name: 'castlid',
          title: 'Speler',
          type: 'object',
          fields: [
            defineField({name: 'speler', title: 'Speler', type: 'reference', to: [{type: 'speler'}]}),
            defineField({name: 'rol', title: 'Rol', type: 'string'}),
          ],
          preview: {
            select: {voornaam: 'speler.voornaam', achternaam: 'speler.achternaam', rol: 'rol', media: 'speler.foto'},
            prepare: ({voornaam, achternaam, rol, media}) => ({
              title: [voornaam, achternaam].filter(Boolean).join(' '),
              subtitle: rol,
              media,
            }),
          },
        }),
      ],
      components: {input: SpelersChecklistInput},
    }),
  ],
  orderings: [
    {
      title: 'Speeldatum (nieuwste eerst)',
      name: 'speeldatumDesc',
      by: [{field: 'eersteSpeeldag', direction: 'desc'}],
    },
  ],
  preview: {
    select: {
      titel: 'titel',
      datum: 'eersteSpeeldag',
      media: 'poster',
      don: 'uitverkochtDonderdag',
      vrij: 'uitverkochtVrijdag',
      zat: 'uitverkochtZaterdag',
    },
    prepare({titel, datum, media, don, vrij, zat}) {
      const voorbij = datum ? isVoorbij(datum) : false
      const uitverkocht = [don && 'do', vrij && 'vr', zat && 'za'].filter(Boolean).join(', ')
      const subtitle = datum
        ? `${voorbij ? 'Archief · ' : 'Komend · '}${formatSpeeldata(datum)}` +
          (!voorbij && uitverkocht ? ` · uitverkocht: ${uitverkocht}` : '')
        : 'Nog geen datum'
      return {title: titel || 'Nieuwe voorstelling', subtitle, media}
    },
  },
})
