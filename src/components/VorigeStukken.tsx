import Link from 'next/link'

import {Poster} from './Poster'
import type {VoorstellingRecent} from '@/sanity/lib/types'
import {formatSpeeldata, jaarVan} from '@/lib/speeldata'

function kort(tekst: string, max = 260) {
  if (tekst.length <= max) return tekst
  return tekst.slice(0, tekst.lastIndexOf(' ', max)) + '…'
}

/**
 * "Ontdek onze vorige stukken": het meest recente gespeelde stuk in de kijker,
 * een paar andere posters en een knop naar het archief.
 */
export function VorigeStukken({stukken}: {stukken: VoorstellingRecent[]}) {
  if (!stukken.length) return null
  const [uitgelicht, ...andere] = stukken

  return (
    <section className="vorige">
      <h2 className="sectietitel">Ontdek onze vorige stukken</h2>

      <article>
      <Link href={`/voorstellingen/${uitgelicht.slug}`} className="uitgelicht">
        <div className="uitgelicht__poster">
          <Poster poster={uitgelicht.poster} titel={uitgelicht.titel} breedte={400} sizes="(max-width: 760px) 40vw, 200px" />
        </div>
        <div className="uitgelicht__info">
          <span className="uitgelicht__label">In de kijker</span>
          <h3 className="uitgelicht__titel">{uitgelicht.titel}</h3>
          <p className="uitgelicht__meta">
            {formatSpeeldata(uitgelicht.eersteSpeeldag)}
            {uitgelicht.genre && <> · {uitgelicht.genre}</>}
          </p>
          {uitgelicht.introTekst && <p className="uitgelicht__intro">{kort(uitgelicht.introTekst)}</p>}
          <span className="uitgelicht__link">Bekijk dit stuk →</span>
        </div>
      </Link>
      </article>

      {andere.length > 0 && (
        <ul className="vorige__andere">
          {andere.map((v) => (
            <li key={v._id}>
              <article>
                <Link href={`/voorstellingen/${v.slug}`} className="archief__item">
                  <Poster poster={v.poster} titel={v.titel} breedte={300} sizes="(max-width: 600px) 30vw, 160px" />
                  <h3 className="archief__titel">{v.titel}</h3>
                  <span className="archief__jaar">{jaarVan(v.eersteSpeeldag)}</span>
                </Link>
              </article>
            </li>
          ))}
        </ul>
      )}

      <p className="vorige__cta">
        <Link href="/archief" className="knop">
          Naar het archief
        </Link>
      </p>
    </section>
  )
}
