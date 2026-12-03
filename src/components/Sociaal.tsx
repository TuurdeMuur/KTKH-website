import {FacebookIcoon, InstagramIcoon, XIcoon} from './Icons'

export type SociaalLinks = {facebook?: string; instagram?: string; x?: string}

export function Sociaal({links, className}: {links: SociaalLinks; className?: string}) {
  const items = [
    {href: links.x, label: 'X', Icoon: XIcoon},
    {href: links.facebook, label: 'Facebook', Icoon: FacebookIcoon},
    {href: links.instagram, label: 'Instagram', Icoon: InstagramIcoon},
  ].filter((i) => i.href)
  if (!items.length) return <div className={className} />
  return (
    <ul className={`sociaal ${className ?? ''}`}>
      {items.map(({href, label, Icoon}) => (
        <li key={label}>
          <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
            <Icoon />
          </a>
        </li>
      ))}
    </ul>
  )
}
