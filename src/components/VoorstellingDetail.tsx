import Image from 'next/image'

import {InfoIcoon, KalenderIcoon, KlapbordIcoon, MaskersIcoon, PenIcoon, TicketIcoon} from './Icons'
import {Fotoalbum} from './Fotoalbum'
import {Poster} from './Poster'
import {Ticketbalk} from './Ticketbalk'
import {Tekst} from './Tekst'
import {urlFor} from '@/sanity/lib/image'
import {isVolledigUitverkocht, type Speler, type Voorstelling} from '@/sanity/lib/types'
import {DAGNAMEN, datumRegel, formatDag, isVoorbij, speeldagen} from '@/lib/speeldata'

/** Alle info van een voorstelling. Gebruikt op de homepagina én op de detailpagina. */
export function VoorstellingDetail({voorstelling, priority}: {voorstelling: Voorstelling; priority?: boolean}) {
  const {titel, eersteSpeeldag, genre, regisseur, schrijver, aanvangsuur, locatie, intro, ticketLink, poster} =
    voorstelling
  const spelers = (voorstelling.spelers ?? []).filter((s): s is Speler => Boolean(s?._id))
  const voorbij = isVoorbij(eersteSpeeldag)
  const dagUitverkocht = voorbij
    ? [false, false, false]
    : [voorstelling.uitverkochtDonderdag, voorstelling.uitverkochtVrijdag, voorstelling.uitverkochtZaterdag].map(
        Boolean,
      )
  const allesUitverkocht = !voorbij && isVolledigUitverkocht(voorstelling)
  const toonTickets = !voorbij && !allesUitverkocht && Boolean(ticketLink)
  const {dagen, staart} = datumRegel(eersteSpeeldag)
  const uitverkochteDagen = speeldagen(eersteSpeeldag)
    .map((datum, i) => (dagUitverkocht[i] ? formatDag(datum, DAGNAMEN[i]) : null))
    .filter(Boolean)

  const knoppen = (metCast: boolean) => (
    <>
      {toonTickets && (
        <a href={ticketLink} className="knop" target="_blank" rel="noopener noreferrer">
          <TicketIcoon /> Bestel tickets
        </a>
      )}
      {metCast && spelers.length > 0 && (
        <a href="#cast" className="knop knop--rand">
          <InfoIcoon /> Ontdek de cast &amp; crew
        </a>
      )}
    </>
  )

  return (
    <article className="voorstelling">
      <div className="voorstelling__poster">
        <Poster poster={poster} titel={titel} breedte={800} sizes="(max-width: 800px) 90vw, 360px" priority={priority} volledig />
      </div>

      <div className="voorstelling__info">
        <p className="datumregel">
          <KalenderIcoon className="datumregel__icoon" />
          <span>
            {dagen.map((dag, i) => (
              <span key={i}>
                {i > 0 && <span className="datumregel__streep"> | </span>}
                <span
                  className={dagUitverkocht[i] ? 'datumregel__dag datumregel__dag--uitverkocht' : 'datumregel__dag'}
                  title={dagUitverkocht[i] ? 'Uitverkocht' : undefined}
                >
                  {dag}
                </span>
              </span>
            ))}{' '}
            {staart}
          </span>
        </p>

        <h1 className="voorstelling__titel">{titel}</h1>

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
              <span className="sr-only">Schrijver: </span>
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

        {allesUitverkocht ? (
          <p className="melding">Alle voorstellingen zijn uitverkocht.</p>
        ) : (
          uitverkochteDagen.length > 0 && (
            <p className="melding">Uitverkocht: {uitverkochteDagen.join(' en ')}.</p>
          )
        )}

        <div className="knoppen knoppen--mobiel" id="knoppen-mobiel">
          {knoppen(true)}
        </div>

        <Tekst value={intro} />

        {!voorbij && (aanvangsuur || locatie) && (
          <p className="praktisch">
            {aanvangsuur && <>Telkens om {aanvangsuur}</>}
            {aanvangsuur && locatie && ' · '}
            {locatie}
          </p>
        )}

        <div className="knoppen knoppen--desktop">{knoppen(false)}</div>
      </div>

      {spelers.length > 0 && (
        <section className="acteurs" id="cast">
          <h2 className="sectietitel">De acteurs</h2>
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
                      {(s.voornaam?.[0] ?? '') + (s.achternaam?.[0] ?? '')}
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
          {(regisseur || schrijver) && (
            <dl className="crew">
              {regisseur && (
                <div>
                  <dt>Regie</dt>
                  <dd>{regisseur}</dd>
                </div>
              )}
              {schrijver && (
                <div>
                  <dt>Auteur</dt>
                  <dd>{schrijver}</dd>
                </div>
              )}
            </dl>
          )}
        </section>
      )}

      {voorstelling.fotos && voorstelling.fotos.length > 0 && (
        <Fotoalbum fotos={voorstelling.fotos.filter((f) => f.asset)} titel={titel} />
      )}
      {toonTickets && ticketLink && <Ticketbalk href={ticketLink} doelId="knoppen-mobiel" />}
    </article>
  )
}
