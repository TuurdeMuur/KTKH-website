import Image from 'next/image'
import Link from 'next/link'

import {FacebookIcoon, InstagramIcoon, KalenderIcoon} from './Icons'
import {Poster} from './Poster'
import {Tekst} from './Tekst'
import {urlFor} from '@/sanity/lib/image'
import type {Homepagina, Instellingen, VoorstellingKort} from '@/sanity/lib/types'
import {jaarVan} from '@/lib/speeldata'

type Props = {
  home: Homepagina | null
  instellingen: Instellingen | null
  recent: VoorstellingKort[]
}

/** De homepagina wanneer er (nog) geen komende voorstelling gepland is. */
export function HomeZonderVoorstelling({home, instellingen, recent}: Props) {
  const titel = home?.welkomTitel || 'Welkom bij KTKH'
  const aankondiging = home?.aankondiging || 'Ons volgende stuk wordt binnenkort aangekondigd.'

  return (
    <div className="home-leeg">
      <section className="welkom">
        <div className="welkom__tekst">
          <h2 className="paginatitel">{titel}</h2>
          {home?.welkomTekst?.length ? (
            <Tekst value={home.welkomTekst} />
          ) : (
            <p className="tekst">
              Het Koninklijk Toneelgezelschap Knokke-Heist brengt al sinds 1907 toneel in Knokke-Heist. Elk jaar
              staan we op de planken van Cultuurcentrum Scharpoord.
            </p>
          )}
          <p>
            <Link href="/over-ons" className="knop knop--rand">
              Meer over ons
            </Link>
          </p>
        </div>
        {home?.afbeelding?.asset && (
          <Image
            className="welkom__foto"
            src={urlFor(home.afbeelding).width(1000).height(750).fit('crop').url()}
            alt={home.afbeelding.alt ?? ''}
            width={1000}
            height={750}
            sizes="(max-width: 760px) 100vw, 480px"
            priority
          />
        )}
      </section>

      <section className="aankondiging">
        <KalenderIcoon className="aankondiging__icoon" />
        <div>
          <h2 className="sr-only">Volgende voorstelling</h2>
          <p className="aankondiging__tekst">{aankondiging}</p>
          {(instellingen?.facebook || instellingen?.instagram) && (
            <p className="aankondiging__volg">
              Blijf op de hoogte:
              {instellingen.facebook && (
                <a href={instellingen.facebook} target="_blank" rel="noopener noreferrer">
                  <FacebookIcoon /> Facebook
                </a>
              )}
              {instellingen.instagram && (
                <a href={instellingen.instagram} target="_blank" rel="noopener noreferrer">
                  <InstagramIcoon /> Instagram
                </a>
              )}
            </p>
          )}
        </div>
      </section>

      {recent.length > 0 && (
        <section className="recent">
          <h2 className="sectietitel">Uit ons archief</h2>
          <ul className="archief archief--recent">
            {recent.map((v) => (
              <li key={v._id}>
                <article>
                  <Link href={`/voorstellingen/${v.slug}`} className="archief__item">
                    <Poster poster={v.poster} titel={v.titel} breedte={400} sizes="(max-width: 600px) 50vw, 250px" />
                    <h3 className="archief__titel">{v.titel}</h3>
                    <span className="archief__jaar">{jaarVan(v.eersteSpeeldag)}</span>
                  </Link>
                </article>
              </li>
            ))}
          </ul>
          <p>
            <Link href="/archief" className="knop">
              Bekijk het volledige archief
            </Link>
          </p>
        </section>
      )}
    </div>
  )
}
