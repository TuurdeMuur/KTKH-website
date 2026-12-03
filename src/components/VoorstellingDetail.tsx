import Image from 'next/image'

import {Fotoalbum} from './Fotoalbum'
import {KalenderIcoon, KlapbordIcoon, KlokIcoon, LocatieIcoon, MaskersIcoon, PenIcoon, TicketIcoon} from './Icons'
import {LeesMeer} from './LeesMeer'
import {Poster} from './Poster'
import {Tekst} from './Tekst'
import {Ticketbalk} from './Ticketbalk'
import {urlFor} from '@/sanity/lib/image'
import {isVolledigUitverkocht, type Speler, type Voorstelling} from '@/sanity/lib/types'
import {DAGNAMEN, formatDag, formatSpeeldata, isVoorbij, speeldagen} from '@/lib/speeldata'

const MAANDEN = ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december']

/** Neutraal silhouet (in huisstijlkleuren) voor spelers zonder foto. */
function Silhouet() {
  return (
    <svg viewBox="0 0 80 80" width="100%" height="100%" aria-hidden>
      <circle cx="40" cy="31" r="14" fill="#fff" opacity="0.9" />
      <path d="M14 76c2-15 13-24 26-24s24 9 26 24" fill="#fff" opacity="0.9" />
    </svg>
  )
}

/**
 * Alle info van een voorstelling. Gebruikt op de homepagina én op de detailpagina.
 * Opbouw: poster + titel, ticketblok (enkel voor komende stukken), intro met "Lees meer",
 * band "De acteurs" en eventueel het fotoalbum.
 */
export function VoorstellingDetail({
  voorstelling,
  priority,
  inklappen = false,
}: {
  voorstelling: Voorstelling
  priority?: boolean
  /** Intro ingeklapt tonen met "Lees meer" (alleen op de homepagina). */
  inklappen?: boolean
}) {
  const {titel, eersteSpeeldag, genre, regisseur, schrijver, aanvangsuur, locatie, intro, ticketLink, poster} =
    voorstelling
  const spelers = (voorstelling.spelers ?? []).filter((s): s is Speler => Boolean(s?._id))
  const voorbij = isVoorbij(eersteSpeeldag)
  const uitverkocht = [voorstelling.uitverkochtDonderdag, voorstelling.uitverkochtVrijdag, voorstelling.uitverkochtZaterdag]
  const allesUitverkocht = !voorbij && isVolledigUitverkocht(voorstelling)
  const toonTickets = !voorbij && !allesUitverkocht && Boolean(ticketLink)

  const dagen = speeldagen(eersteSpeeldag).map((datum, i) => {
    const [, m, d] = datum.split('-').map(Number)
    return {datum, dagnaam: DAGNAMEN[i], dag: d, maand: MAANDEN[m - 1], uitverkocht: Boolean(uitverkocht[i])}
  })

  return (
    <>
      <section className="voorstelling" aria-labelledby="voorstelling-titel">
        <div className="voorstelling__poster">
          <Poster poster={poster} titel={titel} breedte={800} sizes="(max-width: 760px) 70vw, 340px" priority={priority} volledig />
        </div>

        <div className="voorstelling__info">
          <p className="voorstelling__label">{voorbij ? 'Uit ons archief' : 'Volgende voorstelling'}</p>
          <h2 id="voorstelling-titel" className="voorstelling__titel">{titel}</h2>

          <ul className="kenmerken">
            {genre && (
              <li>
                <MaskersIcoon className="kenmerken__icoon" />
                <span className="sr-only">Genre: </span>
                {genre}
              </li>
            )}
            {schrijver && (
              <li>
                <PenIcoon className="kenmerken__icoon" />
                <span className="sr-only">Auteur: </span>
                {schrijver}
              </li>
            )}
            {regisseur && (
              <li>
                <KlapbordIcoon className="kenmerken__icoon" />
                <span className="sr-only">Regie: </span>
                {regisseur}
              </li>
            )}
          </ul>

          {voorbij ? (
            <p className="gespeeld">
              <KalenderIcoon /> Gespeeld op {formatSpeeldata(eersteSpeeldag)}
            </p>
          ) : (
            <section className="ticketblok" aria-labelledby="tickets-titel">
              <h3 id="tickets-titel" className="sr-only">Speeldata en tickets</h3>
              <ul className="ticketblok__dagen">
                {dagen.map((d) => (
                  <li key={d.datum} className={d.uitverkocht ? 'dagvak dagvak--uitverkocht' : 'dagvak'}>
                    <span className="dagvak__naam">{d.dagnaam}</span>
                    <span className="dagvak__nr">{d.dag}</span>
                    {d.uitverkocht ? (
                      <span className="dagvak__status">Uitverkocht</span>
                    ) : (
                      <span className="dagvak__maand">{d.maand}</span>
                    )}
                    <span className="sr-only">
                      {formatDag(d.datum, d.dagnaam)}
                      {d.uitverkocht ? ', uitverkocht' : ''}
                    </span>
                  </li>
                ))}
              </ul>

              {(aanvangsuur || locatie) && (
                <p className="ticketblok__praktisch">
                  {aanvangsuur && (
                    <span>
                      <KlokIcoon /> Telkens om {aanvangsuur.replace('.', ':')}
                    </span>
                  )}
                  {locatie && (
                    <span>
                      <LocatieIcoon /> {locatie}
                    </span>
                  )}
                </p>
              )}

              <div className="ticketblok__acties" id="ticketblok-acties">
                {toonTickets && (
                  <a href={ticketLink} className="knop knop--groot" target="_blank" rel="noopener noreferrer">
                    <TicketIcoon /> Bestel tickets
                  </a>
                )}
                {allesUitverkocht && <p className="melding">Alle voorstellingen zijn uitverkocht.</p>}
                {voorstelling.slug && (
                  <details className="agenda">
                    <summary className="agenda-link">
                      <KalenderIcoon /> Zet in je agenda
                    </summary>
                    <div className="agenda__menu">
                      <p className="agenda__vraag">Welke avond kom je?</p>
                      {dagen.map((d, i) => (
                        <a key={d.datum} href={`/api/agenda/${voorstelling.slug}?dag=${i}`} download>
                          {formatDag(d.datum, d.dagnaam)}
                        </a>
                      ))}
                    </div>
                  </details>
                )}
              </div>
            </section>
          )}

          {intro && intro.length > 0 && (
            <section className="voorstelling__intro" aria-labelledby="intro-titel">
              <h3 id="intro-titel" className="sr-only">Over het stuk</h3>
              {inklappen ? (
                <LeesMeer>
                  <Tekst value={intro} kopNiveau={4} />
                </LeesMeer>
              ) : (
                <Tekst value={intro} kopNiveau={4} />
              )}
            </section>
          )}
        </div>

        {toonTickets && ticketLink && <Ticketbalk href={ticketLink} doelId="ticketblok-acties" />}
      </section>

      {spelers.length > 0 && (
        <section className="acteurs-band" id="cast" aria-labelledby="acteurs-titel">
          <div className="acteurs">
            <h2 id="acteurs-titel" className="bandtitel">De acteurs</h2>
            <ul className="acteurs__lijst">
              {spelers.map((s) => {
                const naam = [s.voornaam, s.achternaam].filter(Boolean).join(' ')
                return (
                  <li key={s._id} className="acteur">
                    {s.foto?.asset ? (
                      <Image
                        src={urlFor(s.foto).width(240).height(240).fit('crop').url()}
                        alt={naam}
                        width={120}
                        height={120}
                        className="acteur__foto"
                      />
                    ) : (
                      <div className="acteur__foto acteur__foto--leeg" aria-hidden>
                        <Silhouet />
                      </div>
                    )}
                    <span className="acteur__naam">
                      {naam}
                      {s.redenNonActief === 'overleden' && ' †'}
                    </span>
                    {s.rol && <span className="acteur__rol">{s.rol}</span>}
                  </li>
                )
              })}
            </ul>
          </div>
        </section>
      )}

      {voorstelling.fotos && voorstelling.fotos.length > 0 && (
        <div className="voorstelling-fotos">
          <Fotoalbum fotos={voorstelling.fotos.filter((f) => f.asset)} titel={titel} />
        </div>
      )}
    </>
  )
}
