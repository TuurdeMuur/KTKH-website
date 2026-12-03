import type {Metadata} from 'next'
import {Cookie, Nunito} from 'next/font/google'

import '../globals.css'
import {Header} from '@/components/Header'
import {Footer} from '@/components/Footer'

// Cookie = het handschrift van "Sinds 1907". Nunito is de webvervanger voor Arial Rounded (logo-tekst).
const cookie = Cookie({weight: '400', subsets: ['latin'], variable: '--font-cookie', display: 'swap'})
const nunito = Nunito({weight: ['800', '900'], subsets: ['latin'], variable: '--font-nunito', display: 'swap'})

export const metadata: Metadata = {
  title: {default: 'KTKH - Koninklijk Toneelgezelschap Knokke-Heist', template: '%s | KTKH'},
  description: 'Koninklijk Toneelgezelschap Knokke-Heist: thuisbasis voor iedere toneelliefhebber in Knokke-Heist.',
}

export default function SiteLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="nl" className={`${cookie.variable} ${nunito.variable}`}>
      <body>
        <Header />
        <main className="container main">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
