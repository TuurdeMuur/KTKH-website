'use client'

/**
 * Fotoalbum van een voorstelling: raster met miniaturen.
 * Klik op een foto om ze groot te bekijken; blader met de pijltjes (ook op het toetsenbord) of veeg.
 */
import Image from 'next/image'
import {useCallback, useEffect, useRef, useState} from 'react'

import {SluitIcoon} from './Icons'
import {urlFor} from '@/sanity/lib/image'
import type {SanityImage} from '@/sanity/lib/types'

type Foto = SanityImage & {_key: string; onderschrift?: string; fotograaf?: string}

export function Fotoalbum({fotos, titel}: {fotos: Foto[]; titel: string}) {
  const [open, setOpen] = useState<number | null>(null)
  const dialoog = useRef<HTMLDialogElement>(null)
  const vegenStart = useRef<number | null>(null)

  const vorige = useCallback(() => setOpen((i) => (i === null ? i : (i - 1 + fotos.length) % fotos.length)), [fotos.length])
  const volgende = useCallback(() => setOpen((i) => (i === null ? i : (i + 1) % fotos.length)), [fotos.length])

  useEffect(() => {
    const d = dialoog.current
    if (!d) return
    if (open !== null && !d.open) d.showModal()
    if (open === null && d.open) d.close()
  }, [open])

  useEffect(() => {
    if (open === null) return
    const toets = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') vorige()
      if (e.key === 'ArrowRight') volgende()
    }
    window.addEventListener('keydown', toets)
    return () => window.removeEventListener('keydown', toets)
  }, [open, vorige, volgende])

  const huidige = open !== null ? fotos[open] : null

  return (
    <section className="fotoalbum">
      <h2 className="sectietitel">Foto&apos;s</h2>
      <ul className="fotoalbum__raster">
        {fotos.map((foto, i) => (
          <li key={foto._key}>
            <button type="button" className="fotoalbum__miniatuur" onClick={() => setOpen(i)}>
              <Image
                src={urlFor(foto).width(500).height(500).fit('crop').url()}
                alt={foto.onderschrift || `Foto ${i + 1} van ${titel}`}
                width={500}
                height={500}
                sizes="(max-width: 600px) 33vw, 200px"
                placeholder={foto.lqip ? 'blur' : 'empty'}
                blurDataURL={foto.lqip}
              />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialoog}
        className="lightbox"
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === e.currentTarget && setOpen(null)}
        onTouchStart={(e) => (vegenStart.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (vegenStart.current === null) return
          const verschil = e.changedTouches[0].clientX - vegenStart.current
          if (Math.abs(verschil) > 50) (verschil > 0 ? vorige : volgende)()
          vegenStart.current = null
        }}
      >
        {huidige && (
          <figure className="lightbox__figuur">
            <Image
              key={huidige._key}
              src={urlFor(huidige).width(1800).fit('max').url()}
              alt={huidige.onderschrift || `Foto ${open! + 1} van ${titel}`}
              width={huidige.afmetingen?.width ?? 1800}
              height={huidige.afmetingen?.height ?? 1200}
              sizes="100vw"
              placeholder={huidige.lqip ? 'blur' : 'empty'}
              blurDataURL={huidige.lqip}
            />
            <figcaption>
              {huidige.onderschrift}
              {huidige.fotograaf && <span className="lightbox__fotograaf"> · Foto: {huidige.fotograaf}</span>}
              <span className="lightbox__teller">
                {open! + 1} / {fotos.length}
              </span>
            </figcaption>
          </figure>
        )}
        <button type="button" className="lightbox__knop lightbox__sluit" aria-label="Sluiten" onClick={() => setOpen(null)}>
          <SluitIcoon />
        </button>
        {fotos.length > 1 && (
          <>
            <button type="button" className="lightbox__knop lightbox__vorige" aria-label="Vorige foto" onClick={vorige}>
              ‹
            </button>
            <button type="button" className="lightbox__knop lightbox__volgende" aria-label="Volgende foto" onClick={volgende}>
              ›
            </button>
          </>
        )}
      </dialog>
    </section>
  )
}
