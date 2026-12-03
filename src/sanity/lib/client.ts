import {createClient, type QueryParams} from 'next-sanity'

import {apiVersion, dataset, projectId} from '../env'

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  // De CDN is snel en gratis; nieuwe inhoud verschijnt dankzij de webhook toch meteen.
  useCdn: true,
  perspective: 'published',
})

/**
 * Haalt data op uit Sanity en bewaart ze in de cache van Next.js.
 * - Elk uur wordt de cache sowieso vernieuwd (zo schuift een stuk vanzelf naar het archief).
 * - Bij publiceren in het CMS vernieuwt de webhook (/api/revalidate) meteen alles met tag "sanity".
 */
export async function sanityFetch<T>(query: string, params: QueryParams = {}): Promise<T> {
  return client.fetch<T>(query, params, {
    next: {revalidate: 3600, tags: ['sanity']},
  })
}
