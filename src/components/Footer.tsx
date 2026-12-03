import Link from 'next/link'

import {Kroon} from './Logo'

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <Kroon className="footer__kroon" />
        <p className="footer__naam">Koninklijk Toneelgezelschap Knokke-Heist</p>
        <p className="footer__sinds">Sinds 1907</p>
        <nav className="footer__nav">
          <Link href="/">Home</Link>
          <Link href="/archief">Archief</Link>
          <Link href="/over-ons">Over ons</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <p className="footer__klein">© {new Date().getFullYear()} KTKH</p>
      </div>
    </footer>
  )
}
