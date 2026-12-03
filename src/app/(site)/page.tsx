import {HomeZonderVoorstelling} from '@/components/HomeZonderVoorstelling'
import {VoorstellingDetail} from '@/components/VoorstellingDetail'
import {VorigeStukken} from '@/components/VorigeStukken'
import {sanityFetch} from '@/sanity/lib/client'
import {
  HOMEPAGINA_QUERY,
  INSTELLINGEN_QUERY,
  KOMENDE_VOORSTELLING_QUERY,
  RECENT_ARCHIEF_QUERY,
} from '@/sanity/lib/queries'
import type {Homepagina, Instellingen, Voorstelling, VoorstellingKort, VoorstellingRecent} from '@/sanity/lib/types'
import {grensKomend} from '@/lib/speeldata'
import {voorstellingMetadata} from '@/lib/metadata'

export async function generateMetadata() {
  const komend = await sanityFetch<Voorstelling | null>(KOMENDE_VOORSTELLING_QUERY, {grens: grensKomend()})
  if (!komend) return {}
  const {title: _titel, ...rest} = voorstellingMetadata(komend)
  return rest
}

// Elk uur opnieuw opbouwen, zodat een gespeeld stuk vanzelf verdwijnt.
export const revalidate = 3600

export default async function HomePage() {
  const komend = await sanityFetch<Voorstelling | null>(KOMENDE_VOORSTELLING_QUERY, {grens: grensKomend()})

  if (!komend) {
    const [home, instellingen, recent] = await Promise.all([
      sanityFetch<Homepagina | null>(HOMEPAGINA_QUERY),
      sanityFetch<Instellingen | null>(INSTELLINGEN_QUERY),
      sanityFetch<VoorstellingKort[]>(RECENT_ARCHIEF_QUERY, {grens: grensKomend()}),
    ])
    return (
      <>
        {process.env.NODE_ENV === 'development' && (
          <div className="dev-hint">
            <strong>Enkel zichtbaar tijdens het ontwikkelen:</strong> er werd geen komende voorstelling gevonden,
            daarom zie je de algemene homepagina. Verwacht je wel een stuk? Controleer of het op{' '}
            <em>Publiceren</em> werd gezet, of de eerste donderdag nog niet voorbij is, en of de dataset in Sanity
            op <em>Public</em> staat.
          </div>
        )}
        <HomeZonderVoorstelling home={home} instellingen={instellingen} recent={recent} />
      </>
    )
  }

  const recent = await sanityFetch<VoorstellingRecent[]>(RECENT_ARCHIEF_QUERY, {grens: grensKomend()})

  return (
    <>
      <VoorstellingDetail voorstelling={komend} priority inklappen />
      <VorigeStukken stukken={recent} />
    </>
  )
}
