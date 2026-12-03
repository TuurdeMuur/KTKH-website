/**
 * "Zet in je agenda": geeft een .ics-bestand voor één voorstellingsavond.
 * ?dag=0 (donderdag), 1 (vrijdag) of 2 (zaterdag). Zonder ?dag krijg je alle drie.
 * Werkt met Google Agenda, Apple Agenda, Outlook…
 */
import {client} from '@/sanity/lib/client'
import {speeldagen, TIJDZONE} from '@/lib/speeldata'

const QUERY = `*[_type == "voorstelling" && slug.current == $slug][0]{titel, eersteSpeeldag, aanvangsuur, locatie, ticketLink}`
const DUUR_MINUTEN = 150

/** Zet een lokale Belgische datum + uur om naar UTC in iCalendar-formaat (20261210T190000Z). */
function naarUtc(datum: string, uur: string): string {
  const [u, m] = uur.split(/[:.u]/).map(Number)
  const [j, mnd, d] = datum.split('-').map(Number)
  // Bepaal het verschil tussen UTC en Brussel op die dag (houdt rekening met zomertijd).
  const gok = Date.UTC(j, mnd - 1, d, u, m || 0)
  const brussel = new Date(new Date(gok).toLocaleString('en-US', {timeZone: TIJDZONE}))
  const utc = new Date(new Date(gok).toLocaleString('en-US', {timeZone: 'UTC'}))
  const echt = new Date(gok - (brussel.getTime() - utc.getTime()))
  return echt.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')
}

function plusMinuten(ical: string, min: number): string {
  const d = new Date(ical.replace(/(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})Z/, '$1-$2-$3T$4:$5:$6Z'))
  return new Date(d.getTime() + min * 60000).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')
}

function escape(tekst: string) {
  return tekst.replace(/[\\,;]/g, (c) => `\\${c}`).replace(/\n/g, '\\n')
}

export async function GET(req: Request, {params}: {params: Promise<{slug: string}>}) {
  const {slug} = await params
  const v = await client.fetch<{
    titel: string
    eersteSpeeldag: string
    aanvangsuur?: string
    locatie?: string
    ticketLink?: string
  } | null>(QUERY, {slug})
  if (!v?.eersteSpeeldag) return new Response('Voorstelling niet gevonden', {status: 404})

  const uur = v.aanvangsuur || '20:00'
  const nu = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')
  const dagParam = new URL(req.url).searchParams.get('dag')
  const dagIndex = dagParam === null ? null : Number(dagParam)
  if (dagIndex !== null && ![0, 1, 2].includes(dagIndex)) {
    return new Response('Ongeldige dag', {status: 400})
  }
  const dagen = speeldagen(v.eersteSpeeldag)
  const gekozen = dagIndex === null ? dagen : [dagen[dagIndex]]

  const events = gekozen.map((datum) => {
    const start = naarUtc(datum, uur)
    return [
      'BEGIN:VEVENT',
      `UID:${slug}-${datum}@ktkh`,
      `DTSTAMP:${nu}`,
      `DTSTART:${start}`,
      `DTEND:${plusMinuten(start, DUUR_MINUTEN)}`,
      `SUMMARY:${escape(`KTKH: ${v.titel}`)}`,
      v.locatie ? `LOCATION:${escape(v.locatie)}` : '',
      v.ticketLink ? `URL:${v.ticketLink}` : '',
      'END:VEVENT',
    ]
      .filter(Boolean)
      .join('\r\n')
  })

  const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//KTKH//Website//NL', 'CALSCALE:GREGORIAN', ...events, 'END:VCALENDAR'].join(
    '\r\n',
  )

  return new Response(ics, {
    headers: {
      'Content-Type': 'text/calendar; charset=utf-8',
      'Content-Disposition': `attachment; filename="ktkh-${slug}${dagIndex === null ? '' : `-${gekozen[0]}`}.ics"`,
    },
  })
}
