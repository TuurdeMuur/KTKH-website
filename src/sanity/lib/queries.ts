import {defineQuery} from 'next-sanity'

/*
 * Alle logica "komend of archief" gebeurt hier op basis van de datum.
 * $grens = vandaag min 2 dagen, zodat een stuk op de homepagina blijft
 * tot en met de zaterdag van de laatste voorstelling.
 */

const spelerVelden = /* groq */ `
  _id, voornaam, achternaam, foto, status, redenNonActief
`

const voorstellingKort = /* groq */ `
  _id, titel, "slug": slug.current, eersteSpeeldag,
  poster { ..., "afmetingen": asset->metadata.dimensions { width, height }, "lqip": asset->metadata.lqip }
`

const uitverkocht = /* groq */ `uitverkochtDonderdag, uitverkochtVrijdag, uitverkochtZaterdag`

/** De eerstvolgende voorstelling (voor homepagina en ticketknop). */
export const KOMENDE_VOORSTELLING_QUERY = defineQuery(`
  *[_type == "voorstelling" && defined(slug.current) && eersteSpeeldag >= $grens]
    | order(eersteSpeeldag asc, _createdAt asc)[0] {
      ${voorstellingKort}, genre, regisseur, schrijver, aanvangsuur, locatie, intro, ticketLink, ${uitverkocht},
      spelers[defined(speler._ref)]{ rol, ...speler->{${spelerVelden}} },
      fotos[]{ ..., "afmetingen": asset->metadata.dimensions { width, height }, "lqip": asset->metadata.lqip }
    }
`)

/** Enkel de ticketlink voor de knop in de header. */
export const TICKETLINK_QUERY = defineQuery(`
  *[_type == "voorstelling" && defined(slug.current) && eersteSpeeldag >= $grens]
    | order(eersteSpeeldag asc, _createdAt asc)[0] { ticketLink, titel, ${uitverkocht} }
`)

/** Alle gespeelde voorstellingen, nieuwste eerst. */
export const ARCHIEF_QUERY = defineQuery(`
  *[_type == "voorstelling" && defined(slug.current) && eersteSpeeldag < $grens]
    | order(eersteSpeeldag desc) { ${voorstellingKort} }
`)

/** Eén voorstelling op basis van het webadres. */
export const VOORSTELLING_QUERY = defineQuery(`
  *[_type == "voorstelling" && slug.current == $slug][0] {
    ${voorstellingKort}, genre, regisseur, schrijver, aanvangsuur, locatie, intro, ticketLink, ${uitverkocht},
    spelers[defined(speler._ref)]{ rol, ...speler->{${spelerVelden}} },
    fotos[]{ ..., "afmetingen": asset->metadata.dimensions { width, height }, "lqip": asset->metadata.lqip }
  }
`)

export const VOORSTELLING_SLUGS_QUERY = defineQuery(`
  *[_type == "voorstelling" && defined(slug.current)].slug.current
`)

/** Contactgegevens en sociale media. */
export const INSTELLINGEN_QUERY = defineQuery(`
  *[_id == "instellingen"][0] { contactIntro, email, telefoon, adres, speelplaats, facebook, instagram, x }
`)

/** De pagina "Over ons". */
export const OVER_ONS_QUERY = defineQuery(`
  *[_id == "overOns"][0] { titel, afbeelding, tekst }
`)

/** Teksten voor de homepagina zonder komend stuk. */
export const HOMEPAGINA_QUERY = defineQuery(`
  *[_id == "homepagina"][0] { welkomTitel, welkomTekst, afbeelding, aankondiging }
`)

/** De laatste 4 gespeelde stukken. */
export const RECENT_ARCHIEF_QUERY = defineQuery(`
  *[_type == "voorstelling" && defined(slug.current) && eersteSpeeldag < $grens]
    | order(eersteSpeeldag desc)[0...4] { ${voorstellingKort}, genre, schrijver, regisseur, "introTekst": pt::text(intro) }
`)
