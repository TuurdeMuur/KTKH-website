import {defineField, defineType} from 'sanity'

/**
 * Teksten voor de homepagina wanneer er géén komende voorstelling is.
 * (Is er wel een komend stuk, dan toont de homepagina dat stuk.)
 */
export const homepagina = defineType({
  name: 'homepagina',
  title: 'Homepagina',
  type: 'document',
  fields: [
    defineField({
      name: 'welkomTitel',
      title: 'Welkomsttitel',
      type: 'string',
      initialValue: 'Welkom bij KTKH',
      description: 'Wordt getoond wanneer er geen komende voorstelling gepland is.',
    }),
    defineField({
      name: 'welkomTekst',
      title: 'Welkomsttekst',
      type: 'blokTekst',
      description: 'Een korte voorstelling van de vereniging.',
    }),
    defineField({
      name: 'afbeelding',
      title: 'Foto',
      type: 'image',
      description: 'Bijvoorbeeld een groepsfoto of een sfeerbeeld van op het podium.',
      options: {hotspot: true},
      fields: [defineField({name: 'alt', title: 'Korte beschrijving', type: 'string'})],
    }),
    defineField({
      name: 'aankondiging',
      title: 'Melding zolang er geen stuk gepland is',
      type: 'string',
      initialValue: 'Ons volgende stuk wordt binnenkort aangekondigd.',
    }),
  ],
  preview: {prepare: () => ({title: 'Homepagina'})},
})
