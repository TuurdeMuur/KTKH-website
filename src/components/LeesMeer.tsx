'use client'

/**
 * Toont een tekst ingeklapt (een paar regels) met een knop "Lees meer".
 * Is de tekst kort genoeg, dan verschijnt er geen knop.
 */
import {useEffect, useId, useRef, useState} from 'react'

export function LeesMeer({children}: {children: React.ReactNode}) {
  const [open, setOpen] = useState(false)
  const [teLang, setTeLang] = useState(true)
  const ref = useRef<HTMLDivElement>(null)
  const id = useId()

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const meet = () => setTeLang(el.scrollHeight > el.clientHeight + 4)
    meet()
    window.addEventListener('resize', meet)
    return () => window.removeEventListener('resize', meet)
  }, [])

  return (
    <div className="leesmeer">
      <div
        id={id}
        ref={ref}
        className={`leesmeer__tekst ${open ? 'leesmeer__tekst--open' : ''} ${!teLang ? 'leesmeer__tekst--kort' : ''}`}
      >
        {children}
      </div>
      {teLang && (
        <button type="button" className="leesmeer__knop" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
          {open ? 'Minder tonen ▴' : 'Lees meer ▾'}
        </button>
      )}
    </div>
  )
}
