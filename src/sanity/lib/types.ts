import type {PortableTextBlock} from 'next-sanity'
import type {SanityImageSource} from '@sanity/image-url'

// Handgeschreven types. Later kan je ze automatisch genereren met `npm run typegen`.

export type SanityImage = SanityImageSource & {
  alt?: string
  asset?: {_ref: string}
  /** Originele afmetingen (enkel waar de query ze ophaalt) */
  afmetingen?: {width: number; height: number}
  /** Kleine wazige voorvertoning (enkel waar de query ze ophaalt) */
  lqip?: string
}

export type Speler = {
  _id: string
  voornaam?: string
  achternaam?: string
  foto?: SanityImage
  status?: 'actief' | 'nonactief'
  redenNonActief?: 'gestopt' | 'overleden'
  /** Rol in een bepaalde voorstelling (enkel binnen een voorstelling) */
  rol?: string
}

export type VoorstellingKort = {
  _id: string
  titel: string
  slug: string
  eersteSpeeldag: string
  poster?: SanityImage
}

export type Uitverkocht = {
  uitverkochtDonderdag?: boolean
  uitverkochtVrijdag?: boolean
  uitverkochtZaterdag?: boolean
}

export function isVolledigUitverkocht(v: Uitverkocht): boolean {
  return Boolean(v.uitverkochtDonderdag && v.uitverkochtVrijdag && v.uitverkochtZaterdag)
}

export type Voorstelling = VoorstellingKort & Uitverkocht & {
  genre?: string
  regisseur?: string
  aanvangsuur?: string
  locatie?: string
  schrijver?: string
  intro?: PortableTextBlock[]
  ticketLink?: string
  spelers?: (Speler | null)[]
  fotos?: (SanityImage & {_key: string; onderschrift?: string; fotograaf?: string})[]
}

export type Instellingen = {
  contactIntro?: PortableTextBlock[]
  email?: string
  telefoon?: string
  adres?: string
  speelplaats?: string
  facebook?: string
  instagram?: string
  x?: string
}

export type OverOns = {
  titel?: string
  afbeelding?: SanityImage
  tekst?: PortableTextBlock[]
}

export type Homepagina = {
  welkomTitel?: string
  welkomTekst?: PortableTextBlock[]
  afbeelding?: SanityImage
  aankondiging?: string
}

/** Archiefstuk met wat extra info om in de kijker te zetten. */
export type VoorstellingRecent = VoorstellingKort & {
  genre?: string
  schrijver?: string
  regisseur?: string
  introTekst?: string
}
