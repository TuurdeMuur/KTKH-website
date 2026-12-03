import Image from 'next/image'

import {urlFor} from '@/sanity/lib/image'
import type {SanityImage} from '@/sanity/lib/types'

// A3 (en alle A-formaten) hebben een verhouding van 1 : √2.
const A_VERHOUDING = Math.SQRT2

type Props = {
  poster?: SanityImage
  titel: string
  breedte: number
  sizes: string
  priority?: boolean
  /** true = de volledige affiche tonen in de eigen verhouding (niet bijsnijden) */
  volledig?: boolean
}

export function Poster({poster, titel, breedte, sizes, priority, volledig}: Props) {
  const verhouding =
    volledig && poster?.afmetingen ? poster.afmetingen.height / poster.afmetingen.width : A_VERHOUDING
  const hoogte = Math.round(breedte * verhouding)
  if (!poster?.asset) {
    return (
      <div className="poster poster--leeg" style={{aspectRatio: `1 / ${A_VERHOUDING}`}}>
        <span>{titel}</span>
      </div>
    )
  }
  return (
    <Image
      className="poster"
      src={
        volledig
          ? urlFor(poster).width(breedte).fit('max').url()
          : urlFor(poster).width(breedte).height(hoogte).fit('crop').url()
      }
      alt={poster.alt || `Affiche van ${titel}`}
      width={breedte}
      height={hoogte}
      sizes={sizes}
      priority={priority}
      placeholder={poster.lqip ? 'blur' : 'empty'}
      blurDataURL={poster.lqip}
    />
  )
}
