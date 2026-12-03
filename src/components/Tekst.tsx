import Image from 'next/image'
import {PortableText, type PortableTextBlock, type PortableTextComponents} from 'next-sanity'

import {urlFor} from '@/sanity/lib/image'
import type {SanityImage} from '@/sanity/lib/types'

const componenten: PortableTextComponents = {
  types: {
    image: ({value}: {value: SanityImage & {onderschrift?: string}}) =>
      value?.asset ? (
        <figure className="tekst__foto">
          <Image
            src={urlFor(value).width(1400).fit('max').url()}
            alt={value.alt ?? ''}
            width={1400}
            height={900}
            sizes="(max-width: 800px) 100vw, 760px"
            style={{width: '100%', height: 'auto'}}
          />
          {value.onderschrift && <figcaption>{value.onderschrift}</figcaption>}
        </figure>
      ) : null,
  },
  marks: {
    link: ({value, children}) => {
      const href: string = value?.href ?? '#'
      const extern = href.startsWith('http')
      return (
        <a href={href} {...(extern ? {target: '_blank', rel: 'noopener noreferrer'} : {})}>
          {children}
        </a>
      )
    },
  },
}

/** Toont tekst uit het CMS (Portable Text). */
export function Tekst({value}: {value?: PortableTextBlock[]}) {
  if (!value?.length) return null
  return (
    <div className="tekst">
      <PortableText value={value} components={componenten} />
    </div>
  )
}
