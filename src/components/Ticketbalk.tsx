'use client'

/**
 * Vaste "Bestel tickets"-balk onderaan het scherm op mobiel.
 * Verschijnt pas wanneer de gewone ticketknop uit beeld gescrold is.
 */
import {useEffect, useState} from 'react'

import {TicketIcoon} from './Icons'

export function Ticketbalk({href, doelId}: {href: string; doelId: string}) {
  const [zichtbaar, setZichtbaar] = useState(false)

  useEffect(() => {
    const doel = document.getElementById(doelId)
    if (!doel) return
    const observer = new IntersectionObserver(([entry]) => {
      // Tonen zodra de knop boven de bovenrand verdwenen is.
      setZichtbaar(!entry.isIntersecting && entry.boundingClientRect.top < 0)
    })
    observer.observe(doel)
    return () => observer.disconnect()
  }, [doelId])

  return (
    <div className={`ticketbalk ${zichtbaar ? 'ticketbalk--zichtbaar' : ''}`} aria-hidden={!zichtbaar}>
      <a href={href} className="knop" target="_blank" rel="noopener noreferrer" tabIndex={zichtbaar ? 0 : -1}>
        <TicketIcoon /> Bestel tickets
      </a>
    </div>
  )
}
