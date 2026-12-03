import type {Metadata} from 'next'
import Image from 'next/image'

import {Tekst} from '@/components/Tekst'
import {sanityFetch} from '@/sanity/lib/client'
import {urlFor} from '@/sanity/lib/image'
import {OVER_ONS_QUERY} from '@/sanity/lib/queries'
import type {OverOns} from '@/sanity/lib/types'

export const revalidate = 3600
export const metadata: Metadata = {title: 'Over ons'}

export default async function OverOnsPage() {
  const data = (await sanityFetch<OverOns | null>(OVER_ONS_QUERY)) ?? {}

  return (
    <section className="pagina" aria-labelledby="over-ons-titel">
      <h2 id="over-ons-titel" className="paginatitel">{data.titel || 'Over ons'}</h2>
      {data.afbeelding?.asset && (
        <Image
          className="pagina__foto"
          src={urlFor(data.afbeelding).width(1600).height(800).fit('crop').url()}
          alt={data.afbeelding.alt ?? ''}
          width={1600}
          height={800}
          sizes="(max-width: 1000px) 100vw, 1000px"
          priority
        />
      )}
      {data.tekst?.length ? (
        <Tekst value={data.tekst} kopNiveau={3} />
      ) : (
        <p>Het Koninklijk Toneelgezelschap Knokke-Heist brengt al sinds 1907 toneel in Knokke-Heist.</p>
      )}
    </section>
  )
}
