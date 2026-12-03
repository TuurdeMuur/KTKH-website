import {UserIcon} from '@sanity/icons/User'
import {defineField, defineType} from 'sanity'

export const speler = defineType({
  name: 'speler',
  title: 'Speler',
  type: 'document',
  icon: UserIcon,
  fields: [
    defineField({
      name: 'voornaam',
      title: 'Voornaam',
      type: 'string',
      validation: (rule) => rule.required().error('Vul een voornaam in.'),
    }),
    defineField({
      name: 'achternaam',
      title: 'Achternaam',
      type: 'string',
      validation: (rule) => rule.required().error('Vul een achternaam in.'),
    }),
    defineField({
      name: 'foto',
      title: 'Profielfoto',
      type: 'image',
      description: 'Liefst een portretfoto. Klik na het uploaden op het potloodje om het gezicht te centreren.',
      options: {hotspot: true},
      validation: (rule) =>
        rule.required().warning('Zonder foto toont de website een silhouet. Voeg liefst een foto toe.'),
    }),
    defineField({
      name: 'lidSinds',
      title: 'Lid sinds (jaartal)',
      type: 'number',
      description: 'Niet verplicht. Bijvoorbeeld 1998.',
      validation: (rule) =>
        rule
          .integer()
          .min(1900)
          .max(new Date().getFullYear())
          .error('Geef een geldig jaartal in, bv. 1998.'),
    }),
    defineField({
      name: 'status',
      title: 'Status',
      type: 'string',
      initialValue: 'actief',
      options: {
        list: [
          {title: 'Actief', value: 'actief'},
          {title: 'Niet meer actief', value: 'nonactief'},
        ],
        layout: 'radio',
        direction: 'horizontal',
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'redenNonActief',
      title: 'Waarom is deze speler niet meer actief?',
      type: 'string',
      options: {
        list: [
          {title: 'Gestopt', value: 'gestopt'},
          {title: 'Overleden', value: 'overleden'},
        ],
        layout: 'radio',
        direction: 'horizontal',
      },
      // Enkel tonen (en verplicht maken) als de speler niet meer actief is.
      hidden: ({document}) => document?.status !== 'nonactief',
      validation: (rule) =>
        rule.custom((reden, context) => {
          if (context.document?.status === 'nonactief' && !reden) {
            return 'Kies of de speler gestopt of overleden is.'
          }
          return true
        }),
    }),
  ],
  orderings: [
    {
      title: 'Achternaam',
      name: 'achternaam',
      by: [
        {field: 'achternaam', direction: 'asc'},
        {field: 'voornaam', direction: 'asc'},
      ],
    },
  ],
  preview: {
    select: {
      voornaam: 'voornaam',
      achternaam: 'achternaam',
      media: 'foto',
      status: 'status',
      reden: 'redenNonActief',
      lidSinds: 'lidSinds',
    },
    prepare({voornaam, achternaam, media, status, reden, lidSinds}) {
      const naam = [voornaam, achternaam].filter(Boolean).join(' ') || 'Nieuwe speler'
      const info =
        status === 'nonactief'
          ? reden === 'overleden'
            ? '✝ Overleden'
            : 'Gestopt'
          : lidSinds
            ? `Actief · lid sinds ${lidSinds}`
            : 'Actief'
      return {title: naam, subtitle: info, media}
    },
  },
})
