import Image from 'next/image'
import {PortableText} from 'next-sanity'

import {Poster} from './Poster'
import {urlFor} from '@/sanity/lib/image'
import {isVolledigUitverkocht, type Speler, type Voorstelling} from '@/sanity/lib/types'
import {DAGNAMEN, formatDag, isVoorbij, speeldagen} from '@/lib/speeldata'

/** Alle info van een voorstelling. Gebruikt op de homepagina én op de detailpagina. */
export function VoorstellingDetail({voorstelling, priority}: {voorstelling: Voorstelling; priority?: boolean}) {
  const {titel, eersteSpeeldag, regisseur, schrijver, aanvangsuur, locatie, intro, ticketLink, poster} = voorstelling
  const spelers = (voorstelling.spelers ?? []).filter((s): s is Speler => Boolean(s))
  const voorbij = isVoorbij(eersteSpeeldag)
  const dagUitverkocht = [
    voorstelling.uitverkochtDonderdag,
    voorstelling.uitverkochtVrijdag,
    voorstelling.uitverkochtZaterdag,
  ]

  return (
    <article className="voorstelling">
      <div className="voorstelling__poster">
        <Poster poster={poster} titel={titel} breedte={800} sizes="(max-width: 800px) 100vw, 400px" priority={priority} />
      </div>

      <div className="voorstelling__info">
        <h1>{titel}</h1>
        <ul className="speeldagen">
          {speeldagen(eersteSpeeldag).map((datum, i) => {
            const uitverkocht = !voorbij && Boolean(dagUitverkocht[i])
            return (
              <li key={datum} className={uitverkocht ? 'speeldag speeldag--uitverkocht' : 'speeldag'}>
                <span className="speeldag__datum">{formatDag(datum, DAGNAMEN[i])}</span>
                {uitverkocht && <span className="badge">Uitverkocht</span>}
              </li>
            )
          })}
        </ul>
        {(aanvangsuur || locatie) && (
          <p className="praktisch">
            {aanvangsuur && <>Telkens om {aanvangsuur}</>}
            {aanvangsuur && locatie && ' · '}
            {locatie}
          </p>
        )}

        <dl className="credits">
          {schrijver && (
            <>
              <dt>Schrijver</dt>
              <dd>{schrijver}</dd>
            </>
          )}
          {regisseur && (
            <>
              <dt>Regie</dt>
              <dd>{regisseur}</dd>
            </>
          )}
        </dl>

        {intro && intro.length > 0 && (
          <div className="intro">
            <PortableText value={intro} />
          </div>
        )}

        {!voorbij &&
          (isVolledigUitverkocht(voorstelling) ? (
            <p className="uitverkocht-melding">Alle voorstellingen zijn uitverkocht.</p>
          ) : (
            ticketLink && (
              <p>
                <a href={ticketLink} className="button button--groot" target="_blank" rel="noopener noreferrer">
                  Koop tickets
                </a>
              </p>
            )
          ))}
      </div>

      {spelers.length > 0 && (
        <section className="spelers">
          <h2>Spelers</h2>
          <ul className="spelers__lijst">
            {spelers.map((s) => {
              const naam = [s.voornaam, s.achternaam].filter(Boolean).join(' ')
              return (
                <li key={s._id} className="speler">
                  {s.foto?.asset ? (
                    <Image
                      src={urlFor(s.foto).width(240).height(240).fit('crop').url()}
                      alt={naam}
                      width={120}
                      height={120}
                      className="speler__foto"
                    />
                  ) : (
                    <div className="speler__foto speler__foto--leeg" aria-hidden>
                      {(s.voornaam?.[0] ?? '') + (s.achternaam?.[0] ?? '')}
                    </div>
                  )}
                  <span>
                    {naam}
                    {s.redenNonActief === 'overleden' && ' ✝'}
                  </span>
                </li>
              )
            })}
          </ul>
        </section>
      )}
    </article>
  )
}
