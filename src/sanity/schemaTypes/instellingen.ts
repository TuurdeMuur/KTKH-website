import {defineField, defineType} from 'sanity'

/** Eén document met algemene gegevens: contact en sociale media. */
export const instellingen = defineType({
  name: 'instellingen',
  title: 'Contact & sociale media',
  type: 'document',
  groups: [
    {name: 'contact', title: 'Contact', default: true},
    {name: 'sociaal', title: 'Sociale media'},
  ],
  fields: [
    defineField({
      name: 'contactIntro',
      title: 'Tekst bovenaan de contactpagina',
      type: 'blokTekst',
      group: 'contact',
    }),
    defineField({name: 'email', title: 'E-mailadres', type: 'string', group: 'contact',
      validation: (rule) => rule.email().error('Dit is geen geldig e-mailadres.')}),
    defineField({name: 'telefoon', title: 'Telefoonnummer', type: 'string', group: 'contact'}),
    defineField({
      name: 'adres',
      title: 'Adres',
      type: 'text',
      rows: 3,
      group: 'contact',
      description: 'Bijvoorbeeld het adres van het secretariaat.',
    }),
    defineField({
      name: 'speelplaats',
      title: 'Waar spelen we?',
      type: 'text',
      rows: 3,
      group: 'contact',
      initialValue: 'Cultuurcentrum Scharpoord, Knokke-Heist',
    }),
    defineField({name: 'facebook', title: 'Facebook', type: 'url', group: 'sociaal'}),
    defineField({name: 'instagram', title: 'Instagram', type: 'url', group: 'sociaal'}),
    defineField({name: 'x', title: 'X (Twitter)', type: 'url', group: 'sociaal'}),
  ],
  preview: {prepare: () => ({title: 'Contact & sociale media'})},
})
