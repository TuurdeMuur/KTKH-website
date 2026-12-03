import type {Metadata} from 'next'
import Link from 'next/link'
import {notFound} from 'next/navigation'

import {VoorstellingDetail} from '@/components/VoorstellingDetail'
import {client, sanityFetch} from '@/sanity/lib/client'
import {VOORSTELLING_QUERY, VOORSTELLING_SLUGS_QUERY} from '@/sanity/lib/queries'
import type {Voorstelling} from '@/sanity/lib/types'
import {isVoorbij} from '@/lib/speeldata'
import {voorstellingMetadata} from '@/lib/metadata'

export const revalidate = 3600

type Props = {params: Promise<{slug: string}>}

export async function generateStaticParams() {
  // Lukt dit niet (bv. Sanity even onbereikbaar tijdens het bouwen), dan worden de pagina's bij het eerste bezoek gemaakt.
  try {
    const slugs = await client.fetch<string[]>(VOORSTELLING_SLUGS_QUERY)
    return slugs.map((slug) => ({slug}))
  } catch {
    return []
  }
}

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {slug} = await params
  const v = await sanityFetch<Voorstelling | null>(VOORSTELLING_QUERY, {slug})
  return voorstellingMetadata(v)
}

export default async function VoorstellingPage({params}: Props) {
  const {slug} = await params
  const voorstelling = await sanityFetch<Voorstelling | null>(VOORSTELLING_QUERY, {slug})
  if (!voorstelling) notFound()

  return (
    <>
      {isVoorbij(voorstelling.eersteSpeeldag) && (
        <p className="terug">
          <Link href="/archief">← Archief</Link>
        </p>
      )}
      <VoorstellingDetail voorstelling={voorstelling} priority />
    </>
  )
}
