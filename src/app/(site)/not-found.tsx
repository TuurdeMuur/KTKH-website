import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="leeg">
      <h2>Pagina niet gevonden</h2>
      <p>
        <Link href="/">Terug naar de homepagina</Link>
      </p>
    </section>
  )
}
