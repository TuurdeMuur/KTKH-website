/**
 * Hulpfuncties voor speeldata.
 *
 * In het CMS vullen leden enkel de eerste speeldag (een donderdag) in.
 * Vrijdag en zaterdag worden hier automatisch berekend.
 * Datums zijn altijd strings in het formaat JJJJ-MM-DD (zoals Sanity ze bewaart).
 */

export const TIJDZONE = 'Europe/Brussels'

/** Telt een aantal dagen op bij een datum (JJJJ-MM-DD). */
export function plusDagen(datum: string, dagen: number): string {
  const d = new Date(`${datum}T12:00:00Z`)
  d.setUTCDate(d.getUTCDate() + dagen)
  return d.toISOString().slice(0, 10)
}

export function isDonderdag(datum: string): boolean {
  return new Date(`${datum}T12:00:00Z`).getUTCDay() === 4
}

/** De drie speeldagen: donderdag, vrijdag en zaterdag. */
export function speeldagen(eersteSpeeldag: string): [string, string, string] {
  return [eersteSpeeldag, plusDagen(eersteSpeeldag, 1), plusDagen(eersteSpeeldag, 2)]
}

/** De datum van vandaag in België (JJJJ-MM-DD). */
export function vandaag(): string {
  // 'sv-SE' geeft toevallig exact het formaat JJJJ-MM-DD.
  return new Date().toLocaleDateString('sv-SE', {timeZone: TIJDZONE})
}

/**
 * Een voorstelling is "voorbij" vanaf de dag na de laatste speeldag (zaterdag).
 * Ze staat dus op de homepagina tot en met de zaterdag van de laatste voorstelling.
 * Dit geeft de vroegste eerste speeldag die nog als "komend" telt.
 */
export function grensKomend(): string {
  return plusDagen(vandaag(), -2)
}

export function isVoorbij(eersteSpeeldag: string): boolean {
  return eersteSpeeldag < grensKomend()
}

const maanden = [
  'januari', 'februari', 'maart', 'april', 'mei', 'juni',
  'juli', 'augustus', 'september', 'oktober', 'november', 'december',
]

function delen(datum: string) {
  const [j, m, d] = datum.split('-').map(Number)
  return {jaar: j, maand: maanden[m - 1], dag: d}
}

/**
 * Leesbare speeldata, bv.
 * "donderdag 11, vrijdag 12 en zaterdag 13 maart 2027"
 * "donderdag 30 september, vrijdag 1 en zaterdag 2 oktober 2027"
 */
export function formatSpeeldata(eersteSpeeldag: string): string {
  const [don, vrij, zat] = speeldagen(eersteSpeeldag).map(delen)
  const metMaand = (x: ReturnType<typeof delen>, volgende: ReturnType<typeof delen>) =>
    x.maand === volgende.maand ? `${x.dag}` : `${x.dag} ${x.maand}`
  const jaarDon = don.jaar !== zat.jaar ? ` ${don.jaar}` : ''
  return (
    `donderdag ${metMaand(don, vrij)}${don.maand !== vrij.maand ? jaarDon : ''}, ` +
    `vrijdag ${metMaand(vrij, zat)} en ` +
    `zaterdag ${zat.dag} ${zat.maand} ${zat.jaar}`
  )
}

export function jaarVan(datum: string): number {
  return Number(datum.slice(0, 4))
}

export const DAGNAMEN = ['donderdag', 'vrijdag', 'zaterdag'] as const

/** Bv. "donderdag 11 maart 2027" */
export function formatDag(datum: string, dagnaam: string): string {
  const {dag, maand, jaar} = delen(datum)
  return `${dagnaam} ${dag} ${maand} ${jaar}`
}

/**
 * Speeldata in het compacte formaat van de huisstijl: "10 | 11 | 12 december 2026".
 * Geeft de drie dagen apart terug, zodat je elke dag apart kan markeren (bv. uitverkocht).
 * Bij een maandovergang: "30 september | 1 | 2 oktober 2027".
 */
export function datumRegel(eersteSpeeldag: string): {dagen: string[]; staart: string} {
  const d = speeldagen(eersteSpeeldag).map(delen)
  const laatste = d[2]
  const dagen = d.map((x, i) => {
    if (i === 2 || (x.maand === laatste.maand && x.jaar === laatste.jaar)) return `${x.dag}`
    return x.jaar === laatste.jaar ? `${x.dag} ${x.maand}` : `${x.dag} ${x.maand} ${x.jaar}`
  })
  return {dagen, staart: `${laatste.maand} ${laatste.jaar}`}
}
