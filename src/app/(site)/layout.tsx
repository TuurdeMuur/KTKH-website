import type {Metadata} from 'next'

import '../globals.css'
import {Header} from '@/components/Header'
import {Footer} from '@/components/Footer'

export const metadata: Metadata = {
  title: {default: 'KTKH', template: '%s | KTKH'},
  description: 'Koninklijk Toneelgezelschap Knokke-Heist: thuisbasis voor iedere toneelliefhebber in Knokke-Heist.',
}

export default function SiteLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="nl">
      <body>
        <Header />
        <main className="container main">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
