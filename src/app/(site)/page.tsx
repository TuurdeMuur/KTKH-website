import Link from 'next/link'

import {VoorstellingDetail} from '@/components/VoorstellingDetail'
import {sanityFetch} from '@/sanity/lib/client'
import {KOMENDE_VOORSTELLING_QUERY} from '@/sanity/lib/queries'
import type {Voorstelling} from '@/sanity/lib/types'
import {grensKomend} from '@/lib/speeldata'
import {voorstellingMetadata} from '@/lib/metadata'

export async function generateMetadata() {
  const komend = await sanityFetch<Voorstelling | null>(KOMENDE_VOORSTELLING_QUERY, {grens: grensKomend()})
  if (!komend) return {}
  const {title: _titel, ...rest} = voorstellingMetadata(komend)
  return rest
}

// Elk uur opnieuw opbouwen, zodat een gespeeld stuk vanzelf verdwijnt.
export const revalidate = 3600

export default async function HomePage() {
  const komend = await sanityFetch<Voorstelling | null>(KOMENDE_VOORSTELLING_QUERY, {grens: grensKomend()})

  if (!komend) {
    return (
      <section className="leeg">
        <h1 className="paginatitel">Binnenkort meer nieuws</h1>
        <p>Er staat momenteel geen voorstelling gepland. Kijk intussen eens in ons archief.</p>
        {process.env.NODE_ENV === 'development' && (
          <div className="dev-hint">
            <strong>Enkel zichtbaar tijdens het ontwikkelen:</strong> er werd geen komende voorstelling gevonden.
            Controleer of de voorstelling op <em>Publiceren</em> werd gezet (een concept is niet zichtbaar), of
            ze een webadres heeft (klik op &quot;Genereer&quot;), of de eerste donderdag nog niet voorbij is, en of
            de dataset in Sanity op <em>Public</em> staat.
          </div>
        )}
        <p>
          <Link href="/archief" className="knop">
            Naar het archief
          </Link>
        </p>
      </section>
    )
  }

  return (
    <>
      <VoorstellingDetail voorstelling={komend} priority />
    </>
  )
}
