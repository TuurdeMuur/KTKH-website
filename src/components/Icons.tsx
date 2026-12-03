/** Kleine, eenvoudige iconen als inline SVG (kleur volgt de tekstkleur). */

type P = {className?: string}
const basis = {width: '1em', height: '1em', 'aria-hidden': true} as const

export const TicketIcoon = ({className}: P) => (
  // Heroicons "ticket" (solid)
  <svg {...basis} viewBox="0 0 24 24" className={className}>
    <path
      fill="currentColor"
      fillRule="evenodd"
      clipRule="evenodd"
      d="M1.5 6.375c0-1.036.84-1.875 1.875-1.875h17.25c1.035 0 1.875.84 1.875 1.875v3.026a.75.75 0 0 1-.375.65 2.249 2.249 0 0 0 0 3.898.75.75 0 0 1 .375.65v3.026c0 1.035-.84 1.875-1.875 1.875H3.375A1.875 1.875 0 0 1 1.5 17.625v-3.026a.75.75 0 0 1 .374-.65 2.249 2.249 0 0 0 0-3.898.75.75 0 0 1-.374-.65V6.375Zm15-1.125a.75.75 0 0 1 .75.75v.75a.75.75 0 0 1-1.5 0V6a.75.75 0 0 1 .75-.75Zm.75 4.5a.75.75 0 0 0-1.5 0v.75a.75.75 0 0 0 1.5 0v-.75Zm-.75 3a.75.75 0 0 1 .75.75v.75a.75.75 0 0 1-1.5 0v-.75a.75.75 0 0 1 .75-.75Zm.75 4.5a.75.75 0 0 0-1.5 0V18a.75.75 0 0 0 1.5 0v-.75ZM6 12a.75.75 0 0 1 .75-.75H12a.75.75 0 0 1 0 1.5H6.75A.75.75 0 0 1 6 12Zm.75 2.25a.75.75 0 0 0 0 1.5h3a.75.75 0 0 0 0-1.5h-3Z"
    />
  </svg>
)

export const KalenderIcoon = ({className}: P) => (
  <svg {...basis} viewBox="0 0 24 24" className={className}>
    <path
      fill="currentColor"
      d="M7 2h2v2h6V2h2v2h2a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2V2ZM5 9v10h14V9H5Z"
    />
  </svg>
)

export const MaskersIcoon = ({className}: P) => (
  <svg {...basis} viewBox="0 0 24 24" className={className}>
    <path
      fill="currentColor"
      d="M2 4.5c3.2 1.3 6.6 1.3 9.8 0 .3 3 .1 6.3-1.3 8.6C9.4 15.4 7.4 16.5 5.9 16.5S2.4 15 1.7 12.4C1.1 10 1.3 6.9 2 4.5Zm2.6 4.6a1 1 0 1 0 2 0 1 1 0 0 0-2 0Zm3.7 0a1 1 0 1 0 2 0 1 1 0 0 0-2 0Zm-3.6 3.7c1 .9 2.5.9 3.5 0-.6-.4-1.2-.6-1.75-.6s-1.15.2-1.75.6ZM12.9 6.9c2.9 1 6 .9 8.9-.4.7 2.3.9 5.4.3 7.8-.7 2.6-2.6 4.2-4.2 4.2-1.5 0-3.5-1.1-4.6-3.4-.7-1.2-.9-2.9-.8-4.6l.4-3.6Zm2.3 4.3a1 1 0 1 0 2 0 1 1 0 0 0-2 0Zm3.7 0a1 1 0 1 0 2 0 1 1 0 0 0-2 0Zm-3 3.4c.6-.5 1.2-.8 1.8-.8.6 0 1.2.3 1.8.8-1 .5-2.6.5-3.6 0Z"
    />
  </svg>
)

export const PenIcoon = ({className}: P) => (
  <svg {...basis} viewBox="0 0 24 24" className={className}>
    <path fill="currentColor" d="M16.9 2.6a2 2 0 0 1 2.8 0l1.7 1.7a2 2 0 0 1 0 2.8L9 19.5 3 21l1.5-6L16.9 2.6Z" />
  </svg>
)

export const KlapbordIcoon = ({className}: P) => (
  <svg {...basis} viewBox="0 0 24 24" className={className}>
    <path
      fill="currentColor"
      d="M3 10h18v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-9Zm-.4-2 1-3.4a2 2 0 0 1 2.5-1.4l13 3.7.1.1-.5 1H2.6Zm4.2-3.3L5.3 7.9h2.4l1.5-2.6-2.4-.6Zm4.5 1.3L9.8 8h2.4l1.4-1.4-2.3-.6Z"
    />
  </svg>
)

export const InfoIcoon = ({className}: P) => (
  <svg {...basis} viewBox="0 0 24 24" className={className}>
    <path
      fill="currentColor"
      d="M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20Zm-1 8v7h2v-7h-2Zm0-3v2h2V7h-2Z"
    />
  </svg>
)

export const MenuIcoon = ({className}: P) => (
  <svg {...basis} viewBox="0 0 24 24" className={className}>
    <path fill="currentColor" d="M3 5h18v2H3V5Zm0 6h18v2H3v-2Zm0 6h18v2H3v-2Z" />
  </svg>
)

export const SluitIcoon = ({className}: P) => (
  <svg {...basis} viewBox="0 0 24 24" className={className}>
    <path
      fill="currentColor"
      d="m5.6 4.2 6.4 6.4 6.4-6.4 1.4 1.4-6.4 6.4 6.4 6.4-1.4 1.4-6.4-6.4-6.4 6.4-1.4-1.4 6.4-6.4-6.4-6.4 1.4-1.4Z"
    />
  </svg>
)

export const XIcoon = ({className}: P) => (
  <svg {...basis} viewBox="0 0 24 24" className={className}>
    <path
      fill="currentColor"
      d="M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.2-8.3L1.8 3h6.4l4.4 5.8L17.8 3Zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5Z"
    />
  </svg>
)

export const FacebookIcoon = ({className}: P) => (
  <svg {...basis} viewBox="0 0 24 24" className={className}>
    <path
      fill="currentColor"
      d="M12 2a10 10 0 0 0-1.6 19.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.3v7A10 10 0 0 0 12 2Z"
    />
  </svg>
)

export const InstagramIcoon = ({className}: P) => (
  <svg {...basis} viewBox="0 0 24 24" className={className}>
    <path
      fill="currentColor"
      d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2Zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.3-3.3a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z"
    />
  </svg>
)

export const KlokIcoon = ({className}: P) => (
  <svg {...basis} viewBox="0 0 24 24" className={className}>
    <path fill="currentColor" d="M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20Zm-1 5v6l5 3 1-1.7-4-2.4V7h-2Z" />
  </svg>
)

export const LocatieIcoon = ({className}: P) => (
  <svg {...basis} viewBox="0 0 24 24" className={className}>
    <path
      fill="currentColor"
      d="M12 2a7 7 0 0 1 7 7c0 5-7 13-7 13S5 14 5 9a7 7 0 0 1 7-7Zm0 4.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z"
    />
  </svg>
)
