import type {PortableTextBlock} from 'next-sanity'
import type {SanityImageSource} from '@sanity/image-url'

// Handgeschreven types. Later kan je ze automatisch genereren met `npm run typegen`.

export type SanityImage = SanityImageSource & {alt?: string; asset?: {_ref: string}}

export type Speler = {
  _id: string
  voornaam?: string
  achternaam?: string
  foto?: SanityImage
  status?: 'actief' | 'nonactief'
  redenNonActief?: 'gestopt' | 'overleden'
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
  regisseur?: string
  aanvangsuur?: string
  locatie?: string
  schrijver?: string
  intro?: PortableTextBlock[]
  ticketLink?: string
  spelers?: (Speler | null)[]
}
