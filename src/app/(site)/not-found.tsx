import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="leeg">
      <h1>Pagina niet gevonden</h1>
      <p>
        <Link href="/">Terug naar de homepagina</Link>
      </p>
    </section>
  )
}
