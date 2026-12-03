/**
 * Het KTKH-logo (kroon) als inline SVG, zodat het scherp blijft en de kleuren
 * via CSS-variabelen meegaan met de huisstijl.
 */

type KroonProps = {
  /** "kleur" = rood/lichtblauw, "wit" = voor op een rode of blauwe achtergrond */
  variant?: 'kleur' | 'wit'
  className?: string
  titel?: string
}

export function Kroon({variant = 'kleur', className, titel}: KroonProps) {
  const links = variant === 'wit' ? '#fff' : 'var(--kleur-rood)'
  const rechts = variant === 'wit' ? 'rgb(255 255 255 / 0.6)' : 'var(--kleur-blauw)'
  return (
    <svg
      viewBox="0 0 319 268"
      className={className}
      role={titel ? 'img' : undefined}
      aria-hidden={titel ? undefined : true}
      aria-label={titel}
    >
      <path fill={links} d="M 158.6 0.8 C 146 0 133.9 6.5 128 17.7 C 116.1 40.4 127.5 63 146.4 70 C 136.1 83.1 119.6 99 95.2 109.5 C 72.4 119.4 51.2 120.8 36.2 120 C 49.6 116.6 59.2 103.9 57.7 89.2 C 56.4 75.7 45.5 64.7 32 63.4 C 14.6 61.6 0 75.3 0.2 92.3 C 0.3 105 8.6 115.7 20 119.5 L 6 220.1 C 5.1 226.5 7.4 233 12 237.4 L 44 268.3 L 82.7 229.6 L 122.1 267.6 L 160.7 228.8 L 160.8 228.8 Z M 158.6 0.8" />
      <path fill={rechts} d="M 160.8 229.6 L 160.8 228.8 L 158.6 0.8 C 178.4 0.6 194.5 16.4 194.7 36.2 C 194.9 51.4 185.5 64.5 172.1 69.8 C 182.7 82.7 199.5 98.3 224.1 108.3 C 247.1 117.7 268.3 118.7 283.2 117.6 C 269.8 114.5 260 101.9 261.1 87.2 C 262.2 73.8 272.9 62.5 286.3 60.9 C 303.7 58.8 318.6 72.3 318.8 89.3 C 318.9 102 310.8 112.8 299.4 116.8 L 315.4 217.2 C 316.4 223.5 314.3 230 309.7 234.6 L 278.3 266.1 L 238.9 228.1 L 200.2 266.8 L 160.8 228.8 L 160.8 228.8 Z M 160.8 229.6" />
    </svg>
  )
}

/** Het primaire logo: lijntjes, kroon, naam en "Sinds 1907". */
export function PrimairLogo({className}: {className?: string}) {
  return (
    <span className={`primair-logo ${className ?? ''}`}>
      <span className="primair-logo__beeld">
        <Swoosh kant="links" />
        <Kroon className="primair-logo__kroon" />
        <Swoosh kant="rechts" />
      </span>
      <span className="primair-logo__naam">Koninklijk Toneelgezelschap Knokke-Heist</span>
      <span className="primair-logo__sinds">Sinds 1907</span>
    </span>
  )
}

function Swoosh({kant}: {kant: 'links' | 'rechts'}) {
  return kant === 'links' ? (
    <svg viewBox="0 0 214.4 14.3" className="primair-logo__swoosh" aria-hidden>
      <path fill="currentColor" d="M 32.99 8.29 C 31.01 7.29 29.5 5.27 29.5 5.27 C 29.5 5.27 36.08 8.25 42.37 9.82 C 49.36 10.87 56.92 11.86 64.84 12.62 C 60.32 11.11 56.74 7.01 56.36 6.86 C 57.38 7.02 82.53 13.94 83.87 13.94 C 83.87 13.94 83.91 13.95 83.98 13.97 C 89.67 14.22 95.43 14.32 101.18 14.23 C 94.17 12.39 87.39 6.86 87.39 6.86 C 87.39 6.86 109.28 13.09 115.19 13.63 C 119.64 13.38 125.07 13.18 131.02 13.02 C 126.77 11.99 120.36 7.84 120.36 7.84 C 120.36 7.84 134.62 12.13 142.86 12.77 L 142.91 12.77 C 174.98 12.25 214.36 12.62 214.36 12.62 L 214.25 10.99 C 214.25 10.99 180.69 10.3 148.49 5.15 C 116.29 0 84.66 4.28 66.87 4.11 C 24.41 3.68 1.39 1.38 0 1.24 C 1.04 1.53 14 5 32.99 8.29" />
    </svg>
  ) : (
    <svg viewBox="0 0 214.4 14.3" className="primair-logo__swoosh" aria-hidden>
      <path fill="currentColor" d="M 181.37 8.29 C 183.36 7.3 184.87 5.28 184.87 5.28 C 184.87 5.28 178.29 8.25 172 9.82 C 165.01 10.88 157.45 11.86 149.53 12.63 C 154.05 11.11 157.62 7.02 158 6.86 C 156.98 7.02 131.84 13.95 130.5 13.95 C 130.5 13.95 130.45 13.95 130.38 13.97 C 124.7 14.22 118.94 14.32 113.18 14.23 C 120.2 12.4 126.98 6.86 126.98 6.86 C 126.98 6.86 105.09 13.1 99.18 13.64 C 94.72 13.39 89.3 13.19 83.34 13.02 C 87.6 11.99 94 7.84 94 7.84 C 94 7.84 79.75 12.13 71.5 12.78 L 71.46 12.78 C 39.39 12.25 0 12.62 0 12.62 L 0.11 10.99 C 0.11 10.99 33.68 10.3 65.88 5.15 C 98.07 0 129.7 4.29 147.5 4.11 C 189.95 3.68 212.98 1.39 214.37 1.25 C 213.33 1.54 200.36 5 181.37 8.29" />
    </svg>
  )
}
