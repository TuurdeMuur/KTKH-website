import {defineField, defineType} from 'sanity'

/** De pagina "Over ons". */
export const overOns = defineType({
  name: 'overOns',
  title: 'Over ons',
  type: 'document',
  fields: [
    defineField({
      name: 'titel',
      title: 'Titel',
      type: 'string',
      initialValue: 'Over ons',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'afbeelding',
      title: 'Grote foto bovenaan',
      type: 'image',
      options: {hotspot: true},
      fields: [defineField({name: 'alt', title: 'Korte beschrijving', type: 'string'})],
    }),
    defineField({
      name: 'tekst',
      title: 'Tekst',
      type: 'blokTekst',
      description: 'Vertel iets over de vereniging, de geschiedenis (sinds 1907!), het bestuur…',
    }),
  ],
  preview: {prepare: () => ({title: 'Over ons'})},
})
