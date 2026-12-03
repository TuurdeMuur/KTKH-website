import type {Metadata} from 'next'
import Link from 'next/link'

import {Poster} from '@/components/Poster'
import {sanityFetch} from '@/sanity/lib/client'
import {ARCHIEF_QUERY} from '@/sanity/lib/queries'
import type {VoorstellingKort} from '@/sanity/lib/types'
import {grensKomend, jaarVan} from '@/lib/speeldata'

export const revalidate = 3600

export const metadata: Metadata = {title: 'Archief'}

export default async function ArchiefPage() {
  const voorstellingen = await sanityFetch<VoorstellingKort[]>(ARCHIEF_QUERY, {grens: grensKomend()})

  return (
    <>
      <h1 className="paginatitel">Archief</h1>
      {voorstellingen.length === 0 ? (
        <p>Er staan nog geen voorstellingen in het archief.</p>
      ) : (
        <ul className="archief">
          {voorstellingen.map((v, i) => (
            <li key={v._id}>
              <Link href={`/voorstellingen/${v.slug}`} className="archief__item">
                <Poster
                  poster={v.poster}
                  titel={v.titel}
                  breedte={400}
                  sizes="(max-width: 600px) 50vw, 250px"
                  priority={i < 4}
                />
                <span className="archief__titel">{v.titel}</span>
                <span className="archief__jaar">{jaarVan(v.eersteSpeeldag)}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
