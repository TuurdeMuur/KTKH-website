import Link from 'next/link'

import {sanityFetch} from '@/sanity/lib/client'
import {TICKETLINK_QUERY} from '@/sanity/lib/queries'
import {isVolledigUitverkocht, type Uitverkocht} from '@/sanity/lib/types'
import {grensKomend} from '@/lib/speeldata'

export async function Header() {
  const komend = await sanityFetch<({ticketLink?: string; titel?: string} & Uitverkocht) | null>(TICKETLINK_QUERY, {
    grens: grensKomend(),
  })

  return (
    <header className="header">
      <div className="container header__inner">
        <Link href="/" className="logo">
          KTKH
        </Link>
        <nav className="nav">
          <Link href="/">Home</Link>
          <Link href="/archief">Archief</Link>
          {/* Geen ticketknop als er geen komend stuk is of als alle drie de dagen uitverkocht zijn. */}
          {komend?.ticketLink && !isVolledigUitverkocht(komend) && (
            <a
              href={komend.ticketLink}
              className="button"
              target="_blank"
              rel="noopener noreferrer"
              title={komend.titel ? `Tickets voor ${komend.titel}` : undefined}
            >
              Tickets
            </a>
          )}
        </nav>
      </div>
    </header>
  )
}
