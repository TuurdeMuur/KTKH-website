import Link from 'next/link'

import {VoorstellingDetail} from '@/components/VoorstellingDetail'
import {sanityFetch} from '@/sanity/lib/client'
import {KOMENDE_VOORSTELLING_QUERY} from '@/sanity/lib/queries'
import type {Voorstelling} from '@/sanity/lib/types'
import {grensKomend} from '@/lib/speeldata'

// Elk uur opnieuw opbouwen, zodat een gespeeld stuk vanzelf verdwijnt.
export const revalidate = 3600

export default async function HomePage() {
  const komend = await sanityFetch<Voorstelling | null>(KOMENDE_VOORSTELLING_QUERY, {grens: grensKomend()})

  if (!komend) {
    return (
      <section className="leeg">
        <h1>Binnenkort meer nieuws</h1>
        <p>Er staat momenteel geen voorstelling gepland. Kijk intussen eens in ons archief.</p>
        <p>
          <Link href="/archief" className="button">
            Naar het archief
          </Link>
        </p>
      </section>
    )
  }

  return (
    <>
      <p className="label">Volgende voorstelling</p>
      <VoorstellingDetail voorstelling={komend} priority />
    </>
  )
}
