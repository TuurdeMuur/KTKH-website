import type {StructureResolver} from 'sanity/structure'
import {CalendarIcon} from '@sanity/icons/Calendar'
import {ArchiveIcon} from '@sanity/icons/Archive'
import {UserIcon} from '@sanity/icons/User'
import {UsersIcon} from '@sanity/icons/Users'
import {ClockIcon} from '@sanity/icons/Clock'
import {InfoOutlineIcon} from '@sanity/icons/InfoOutline'
import {EnvelopeIcon} from '@sanity/icons/Envelope'
import {HomeIcon} from '@sanity/icons/Home'

import {grensKomend} from '../lib/speeldata'

/**
 * Het menu links in het CMS.
 * "Komend" en "Archief" worden bepaald op basis van de datum, net zoals op de website.
 */
export const structure: StructureResolver = (S) => {
  const grens = grensKomend()

  return S.list()
    .title('KTKH')
    .items([
      S.listItem()
        .title('Komende voorstellingen')
        .icon(CalendarIcon)
        .child(
          S.documentList()
            .title('Komende voorstellingen')
            .schemaType('voorstelling')
            .apiVersion('2025-10-01')
            .filter('_type == "voorstelling" && (!defined(eersteSpeeldag) || eersteSpeeldag >= $grens)')
            .params({grens})
            .defaultOrdering([{field: 'eersteSpeeldag', direction: 'asc'}])
            .initialValueTemplates([S.initialValueTemplateItem('voorstelling')]),
        ),
      S.listItem()
        .title('Archief (gespeelde stukken)')
        .icon(ArchiveIcon)
        .child(
          S.documentList()
            .title('Archief')
            .schemaType('voorstelling')
            .apiVersion('2025-10-01')
            .filter('_type == "voorstelling" && eersteSpeeldag < $grens')
            .params({grens})
            .defaultOrdering([{field: 'eersteSpeeldag', direction: 'desc'}])
            .initialValueTemplates([S.initialValueTemplateItem('voorstelling')]),
        ),
      S.divider(),
      S.listItem()
        .title('Actieve spelers')
        .icon(UserIcon)
        .child(
          S.documentList()
            .title('Actieve spelers')
            .schemaType('speler')
            .apiVersion('2025-10-01')
            .filter('_type == "speler" && status != "nonactief"')
            .defaultOrdering([{field: 'achternaam', direction: 'asc'}])
            .initialValueTemplates([S.initialValueTemplateItem('speler')]),
        ),
      S.listItem()
        .title('Oud-spelers')
        .icon(ClockIcon)
        .child(
          S.documentList()
            .title('Oud-spelers')
            .schemaType('speler')
            .apiVersion('2025-10-01')
            .filter('_type == "speler" && status == "nonactief"')
            .defaultOrdering([{field: 'achternaam', direction: 'asc'}]),
        ),
      S.listItem()
        .title('Alle spelers')
        .icon(UsersIcon)
        .child(S.documentTypeList('speler').title('Alle spelers')),
      S.divider(),
      // Pagina's waarvan er maar één bestaat: meteen het formulier openen.
      S.listItem()
        .title('Homepagina (als er geen stuk is)')
        .icon(HomeIcon)
        .child(S.document().schemaType('homepagina').documentId('homepagina').title('Homepagina')),
      S.listItem()
        .title('Over ons')
        .icon(InfoOutlineIcon)
        .child(S.document().schemaType('overOns').documentId('overOns').title('Over ons')),
      S.listItem()
        .title('Contact & sociale media')
        .icon(EnvelopeIcon)
        .child(S.document().schemaType('instellingen').documentId('instellingen').title('Contact & sociale media')),
    ])
}
