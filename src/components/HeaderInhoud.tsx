'use client'

import Link from 'next/link'
import {usePathname} from 'next/navigation'
import {useEffect, useState} from 'react'

import {MenuIcoon, SluitIcoon, TicketIcoon} from './Icons'
import {Kroon, PrimairLogo} from './Logo'
import {Sociaal, type SociaalLinks} from './Sociaal'

const LINKS_LINKS = [
  {href: '/', label: 'Home'},
  {href: '/archief', label: 'Archief'},
]
const LINKS_RECHTS = [
  {href: '/contact', label: 'Contact'},
  {href: '/over-ons', label: 'Over ons'},
]
const MOBIEL_MENU = [...LINKS_LINKS, LINKS_RECHTS[1], LINKS_RECHTS[0]]

function isActief(pad: string, href: string) {
  if (href === '/') return pad === '/'
  // Een voorstellingspagina hoort bij het archief.
  if (href === '/archief') return pad.startsWith('/archief') || pad.startsWith('/voorstellingen')
  return pad.startsWith(href)
}

type Props = {ticketLink?: string; sociaal: SociaalLinks}

export function HeaderInhoud({ticketLink, sociaal}: Props) {
  const pad = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)

  // Menu sluiten bij navigeren, en niet laten scrollen terwijl het open is.
  useEffect(() => setMenuOpen(false), [pad])
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const navLink = ({href, label}: {href: string; label: string}) => (
    <Link key={href} href={href} className="nav__link" aria-current={isActief(pad, href) ? 'page' : undefined}>
      {label}
    </Link>
  )

  return (
    <header className="header">
      <div className="header__inner container">
        <Sociaal links={sociaal} className="header__sociaal" />

        {/* Het logo is de h1 van elke pagina: de naam is enkel voor schermlezers en de outline. */}
        <Link href="/" className="header__logo">
          <h1 className="sr-only">Koninklijk Toneelgezelschap Knokke-Heist</h1>
          <span aria-hidden="true" className="header__logo-beeld">
            <PrimairLogo className="header__logo-groot" />
            <Kroon className="header__logo-klein" />
          </span>
        </Link>

        {/* Eén menu; de twee helften staan links en rechts van het logo (via CSS grid). */}
        <nav className="header__hoofdmenu" aria-labelledby="hoofdmenu-titel">
          <h2 id="hoofdmenu-titel" className="sr-only">Hoofdmenu</h2>
          <div className="header__nav header__nav--links">{LINKS_LINKS.map(navLink)}</div>
          <div className="header__nav header__nav--rechts">{LINKS_RECHTS.map(navLink)}</div>
        </nav>

        <div className="header__acties">
          {ticketLink && (
            <a href={ticketLink} className="knop header__tickets" target="_blank" rel="noopener noreferrer" aria-label="Bestel tickets">
              <TicketIcoon />
              <span className="header__tickets-tekst">Bestel tickets</span>
            </a>
          )}
          <button
            type="button"
            className="header__menuknop"
            aria-label="Menu openen"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
          >
            <MenuIcoon />
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="mobiel-menu" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="mobiel-menu__top">
            <span />
            <Kroon variant="wit" className="mobiel-menu__kroon" />
            <button type="button" className="mobiel-menu__sluit" aria-label="Menu sluiten" onClick={() => setMenuOpen(false)}>
              <SluitIcoon />
            </button>
          </div>
          <nav className="mobiel-menu__nav" aria-labelledby="mobiel-menu-titel">
            <h2 id="mobiel-menu-titel" className="sr-only">Menu</h2>
            {MOBIEL_MENU.map(({href, label}) => (
              <Link key={href} href={href} onClick={() => setMenuOpen(false)}>
                {label}
              </Link>
            ))}
          </nav>
          <Sociaal links={sociaal} className="mobiel-menu__sociaal" />
        </div>
      )}
    </header>
  )
}
