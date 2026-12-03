import type {Metadata} from 'next'

import {formatSpeeldata} from './speeldata'
import {urlFor} from '@/sanity/lib/image'
import type {Voorstelling} from '@/sanity/lib/types'

/** Titel, beschrijving en deelafbeelding (poster) voor Facebook, WhatsApp, Google… */
export function voorstellingMetadata(v: Voorstelling | null): Metadata {
  if (!v) return {title: 'Voorstelling'}
  const description = `${v.titel}: ${formatSpeeldata(v.eersteSpeeldag)}.`
  const images = v.poster?.asset ? [{url: urlFor(v.poster).width(1200).url(), width: 1200}] : undefined
  return {title: v.titel, description, openGraph: {title: v.titel, description, images}}
}
