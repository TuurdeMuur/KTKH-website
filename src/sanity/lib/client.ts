import {createClient, type QueryParams} from 'next-sanity'

import {apiVersion, dataset, projectId} from '../env'

const isDev = process.env.NODE_ENV === 'development'

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  // De CDN is snel en gratis; nieuwe inhoud verschijnt dankzij de webhook toch meteen.
  // Lokaal (npm run dev) altijd rechtstreeks, zodat je wijzigingen meteen ziet.
  useCdn: !isDev,
  perspective: 'published',
})

/**
 * Haalt data op uit Sanity en bewaart ze in de cache van Next.js.
 * - Elk uur wordt de cache sowieso vernieuwd (zo schuift een stuk vanzelf naar het archief).
 * - Bij publiceren in het CMS vernieuwt de webhook (/api/revalidate) meteen alles met tag "sanity".
 * - Lokaal (npm run dev) wordt niets bewaard, zodat je wijzigingen meteen ziet.
 */
export async function sanityFetch<T>(query: string, params: QueryParams = {}): Promise<T> {
  if (isDev) {
    // Lokaal niets bewaren: na "Publiceren" in de Studio volstaat het om de pagina te herladen.
    return client.fetch<T>(query, params, {cache: 'no-store'})
  }
  return client.fetch<T>(query, params, {
    next: {revalidate: 3600, tags: ['sanity']},
  })
}
