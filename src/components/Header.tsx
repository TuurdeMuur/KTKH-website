import {HeaderInhoud} from './HeaderInhoud'
import {sanityFetch} from '@/sanity/lib/client'
import {INSTELLINGEN_QUERY, TICKETLINK_QUERY} from '@/sanity/lib/queries'
import {isVolledigUitverkocht, type Instellingen, type Uitverkocht} from '@/sanity/lib/types'
import {grensKomend} from '@/lib/speeldata'

/** Haalt de gegevens voor de header op (ticketlink en sociale media). */
export async function Header() {
  const [komend, instellingen] = await Promise.all([
    sanityFetch<({ticketLink?: string; titel?: string} & Uitverkocht) | null>(TICKETLINK_QUERY, {
      grens: grensKomend(),
    }),
    sanityFetch<Instellingen | null>(INSTELLINGEN_QUERY),
  ])

  // Geen ticketknop als er geen komend stuk is of als alle drie de dagen uitverkocht zijn.
  const ticketLink = komend?.ticketLink && !isVolledigUitverkocht(komend) ? komend.ticketLink : undefined

  return (
    <HeaderInhoud
      ticketLink={ticketLink}
      sociaal={{facebook: instellingen?.facebook, instagram: instellingen?.instagram, x: instellingen?.x}}
    />
  )
}
