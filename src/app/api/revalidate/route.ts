/**
 * Webhook-ontvanger: Sanity roept dit adres op telkens iemand iets publiceert.
 * Daarna wordt de cache van de website meteen vernieuwd.
 * Instellen: zie README, stap "Webhook".
 */
import {revalidateTag} from 'next/cache'
import {type NextRequest, NextResponse} from 'next/server'
import {parseBody} from 'next-sanity/webhook'

export async function POST(req: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET
  if (!secret) {
    return new NextResponse('SANITY_REVALIDATE_SECRET ontbreekt op de server', {status: 500})
  }

  try {
    const {isValidSignature, body} = await parseBody<{_type?: string}>(req, secret, true)
    if (!isValidSignature) {
      return new NextResponse('Ongeldige handtekening', {status: 401})
    }
    // Alle Sanity-data hangt aan de tag "sanity"; alles vernieuwen is eenvoudig en veilig.
    revalidateTag('sanity', 'max')
    return NextResponse.json({vernieuwd: true, type: body?._type ?? null, tijd: Date.now()})
  } catch (err) {
    console.error(err)
    return new NextResponse('Fout bij het verwerken van de webhook', {status: 500})
  }
}
