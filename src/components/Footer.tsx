import Link from 'next/link'

import {TicketIcoon} from './Icons'
import {Kroon} from './Logo'
import {Sociaal} from './Sociaal'
import {sanityFetch} from '@/sanity/lib/client'
import {INSTELLINGEN_QUERY, TICKETLINK_QUERY} from '@/sanity/lib/queries'
import {isVolledigUitverkocht, type Instellingen, type Uitverkocht} from '@/sanity/lib/types'
import {grensKomend} from '@/lib/speeldata'

export async function Footer() {
  const [i, komend] = await Promise.all([
    sanityFetch<Instellingen | null>(INSTELLINGEN_QUERY),
    sanityFetch<({ticketLink?: string; titel?: string} & Uitverkocht) | null>(TICKETLINK_QUERY, {
      grens: grensKomend(),
    }),
  ])
  const ticketLink = komend?.ticketLink && !isVolledigUitverkocht(komend) ? komend.ticketLink : undefined

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <h2 className="sr-only">Over KTKH en contact</h2>
        <Kroon className="footer__kroon" />
        <p className="footer__naam">Koninklijk Toneelgezelschap Knokke-Heist</p>
        <p className="footer__sinds">Sinds 1907</p>

        {ticketLink && (
          <a href={ticketLink} className="knop footer__tickets" target="_blank" rel="noopener noreferrer">
            <TicketIcoon /> Tickets voor {komend?.titel}
          </a>
        )}

        <nav className="footer__nav" aria-labelledby="footermenu-titel">
          <h3 id="footermenu-titel" className="sr-only">Snel naar</h3>
          <Link href="/">Home</Link>
          <Link href="/archief">Archief</Link>
          <Link href="/over-ons">Over ons</Link>
          <Link href="/contact">Contact</Link>
        </nav>

        {(i?.email || i?.telefoon) && (
          <p className="footer__contact">
            {i.email && <a href={`mailto:${i.email}`}>{i.email}</a>}
            {i.email && i.telefoon && ' · '}
            {i.telefoon && <a href={`tel:${i.telefoon.replace(/\s/g, '')}`}>{i.telefoon}</a>}
          </p>
        )}
        {i && <Sociaal links={i} className="footer__sociaal" />}

        <p className="footer__klein">© {new Date().getFullYear()} KTKH</p>
      </div>
    </footer>
  )
}
