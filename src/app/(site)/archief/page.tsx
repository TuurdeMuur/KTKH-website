import type {Metadata} from 'next'
import Link from 'next/link'

import {Poster} from '@/components/Poster'
import {sanityFetch} from '@/sanity/lib/client'
import {ARCHIEF_QUERY} from '@/sanity/lib/queries'
import type {VoorstellingKort} from '@/sanity/lib/types'
import {grensKomend, jaarVan} from '@/lib/speeldata'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'Archief',
  description: 'Alle voorstellingen van het Koninklijk Toneelgezelschap Knokke-Heist.',
}

export default async function ArchiefPage() {
  const voorstellingen = await sanityFetch<VoorstellingKort[]>(ARCHIEF_QUERY, {grens: grensKomend()})

  // Groeperen per jaar (de lijst is al gesorteerd van nieuw naar oud).
  const perJaar = new Map<number, VoorstellingKort[]>()
  for (const v of voorstellingen) {
    const jaar = jaarVan(v.eersteSpeeldag)
    perJaar.set(jaar, [...(perJaar.get(jaar) ?? []), v])
  }
  const jaren = [...perJaar.keys()]
  let teller = 0

  return (
    <section aria-labelledby="archief-titel">
      <h2 id="archief-titel" className="paginatitel">Archief</h2>
      {voorstellingen.length === 0 ? (
        <p>Er staan nog geen voorstellingen in het archief.</p>
      ) : (
        <>
          {jaren.length > 3 && (
            <nav aria-labelledby="jaren-titel">
              <h3 id="jaren-titel" className="sr-only">Spring naar jaar</h3>
              <ul className="archief-jaren">
                {jaren.map((jaar) => (
                  <li key={jaar}>
                    <a href={`#jaar-${jaar}`}>{jaar}</a>
                  </li>
                ))}
              </ul>
            </nav>
          )}
          {jaren.map((jaar) => (
            <section key={jaar} id={`jaar-${jaar}`} className="archief-jaar" aria-labelledby={`jaar-${jaar}-titel`}>
              <h3 id={`jaar-${jaar}-titel`} className="archief-jaar__titel">{jaar}</h3>
              <ul className="archief">
                {perJaar.get(jaar)!.map((v) => {
                  const priority = teller++ < 4
                  return (
                    <li key={v._id}>
                      <article>
                      <Link href={`/voorstellingen/${v.slug}`} className="archief__item">
                        <Poster
                          poster={v.poster}
                          titel={v.titel}
                          breedte={400}
                          sizes="(max-width: 600px) 50vw, 250px"
                          priority={priority}
                        />
                        <h4 className="archief__titel">{v.titel}</h4>
                      </Link>
                      </article>
                    </li>
                  )
                })}
              </ul>
            </section>
          ))}
        </>
      )}
    </section>
  )
}
