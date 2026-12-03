import {defineArrayMember, defineField, defineType} from 'sanity'

/**
 * Herbruikbaar tekstveld met eenvoudige opmaak (vet, schuin, links, tussentitels, lijstjes, foto's).
 * Gebruik in een schema als: {name: 'tekst', type: 'blokTekst'}
 */
export const blokTekst = defineType({
  name: 'blokTekst',
  title: 'Tekst',
  type: 'array',
  of: [
    defineArrayMember({
      type: 'block',
      styles: [
        {title: 'Gewoon', value: 'normal'},
        {title: 'Tussentitel', value: 'h2'},
      ],
      lists: [{title: 'Opsomming', value: 'bullet'}],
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
                validation: (rule) => rule.uri({scheme: ['http', 'https', 'mailto', 'tel']}),
              }),
            ],
          },
        ],
      },
    }),
    defineArrayMember({
      type: 'image',
      title: 'Foto',
      options: {hotspot: true},
      fields: [
        defineField({name: 'alt', title: 'Korte beschrijving', type: 'string'}),
        defineField({name: 'onderschrift', title: 'Onderschrift', type: 'string'}),
      ],
    }),
  ],
})
