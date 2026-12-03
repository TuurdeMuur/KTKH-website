/**
 * Hier draait het CMS (Sanity Studio) op /studio.
 * Leden loggen in met het account waarmee ze uitgenodigd werden.
 */
import {NextStudio} from 'next-sanity/studio'
import config from '../../../../sanity.config'

export const dynamic = 'force-static'

export {metadata, viewport} from 'next-sanity/studio'

export default function StudioPage() {
  return <NextStudio config={config} />
}
