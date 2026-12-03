import type {Metadata} from 'next'

import {Sociaal} from '@/components/Sociaal'
import {Tekst} from '@/components/Tekst'
import {sanityFetch} from '@/sanity/lib/client'
import {INSTELLINGEN_QUERY} from '@/sanity/lib/queries'
import type {Instellingen} from '@/sanity/lib/types'

export const revalidate = 3600
export const metadata: Metadata = {title: 'Contact'}

export default async function ContactPage() {
  const i = (await sanityFetch<Instellingen | null>(INSTELLINGEN_QUERY)) ?? {}

  return (
    <section className="pagina" aria-labelledby="contact-titel">
      <h2 id="contact-titel" className="paginatitel">Contact</h2>
      <Tekst value={i.contactIntro} />

      <div className="contact">
        {(i.email || i.telefoon || i.adres) && (
          <section>
            <h3 className="sectietitel">Schrijf ons</h3>
            {i.email && (
              <p>
                <a href={`mailto:${i.email}`}>{i.email}</a>
              </p>
            )}
            {i.telefoon && (
              <p>
                <a href={`tel:${i.telefoon.replace(/\s/g, '')}`}>{i.telefoon}</a>
              </p>
            )}
            {i.adres && <p className="meerdere-regels">{i.adres}</p>}
          </section>
        )}
        {i.speelplaats && (
          <section>
            <h3 className="sectietitel">Waar spelen we?</h3>
            <p className="meerdere-regels">{i.speelplaats}</p>
          </section>
        )}
        {(i.facebook || i.instagram || i.x) && (
          <section>
            <h3 className="sectietitel">Volg ons</h3>
            <Sociaal links={i} className="sociaal--groot" />
          </section>
        )}
      </div>
    </section>
  )
}
