# Website KTKH

Website van toneelvereniging KTKH, gebouwd met **Next.js** (de website) en **Sanity** (het CMS).
Het CMS zit ingebouwd in de website op **`/studio`**: leden surfen naar `jouwsite.be/studio`, loggen in en kunnen meteen voorstellingen en leden beheren.

## Wat zit erin?

**In het CMS (`/studio`)**

- **Voorstellingen**: titel, genre, eerste speeldag (een donderdag; vrijdag en zaterdag worden automatisch berekend), uitverkocht per dag (do/vr/za, manueel aan te vinken), regisseur, schrijver, introtekst, ticketlink en poster (A3).
- **Leden** (in de code nog het type `speler`): voornaam, achternaam, profielfoto, lid sinds (optioneel) en status. Ook leden die niet op het podium staan (bv. decorbouwers) horen hier. Zet je een lid op "Niet meer actief", dan moet je kiezen tussen *gestopt* of *overleden*.
- **Spelers kiezen bij een voorstelling** gaat met aanvinkvakjes. Bij een komend stuk zie je enkel actieve leden; bij een oud stuk (datum in het verleden) zie je iedereen. Met de schakelaar "Toon ook oud-leden" kan je dat altijd wijzigen.
- **Over ons** en **Contact & sociale media**: elk één formulier. De sociale-medialinks verschijnen automatisch in de header.
- Het menu links is opgedeeld in *Komende voorstellingen*, *Archief*, *Actieve leden*, *Oud-leden* en *Alle leden*. De Studio staat in het Nederlands.

**Op de website**

- **Homepagina**: toont enkel de eerstvolgende voorstelling. Een stuk blijft daar staan tot en met de zaterdag van de laatste voorstelling.
- **Ticketknop in de header**: gebruikt automatisch de ticketlink van die voorstelling. Is er geen komend stuk, of zijn alle drie de dagen uitverkocht, dan verdwijnt de knop.
- **Archief** (`/archief`): alle gespeelde stukken als raster van posters, nieuwste eerst.
- **Detailpagina** (`/voorstellingen/titel-van-het-stuk`): alle info, speeldata (een uitverkochte dag wordt doorstreept) en de acteurs met foto.
- **Over ons** (`/over-ons`) en **Contact** (`/contact`).
- Op mobiel: kroon in het midden, ticketknop en een hamburgermenu dat een volledig rood menu opent.

Er is geen "status"-veld voor voorstellingen: of iets op de homepagina of in het archief staat, wordt **volledig bepaald door de datum**. Oude stukken invoeren = gewoon een datum in het verleden kiezen.

---

## Opstarten (eenmalig)

Je hebt nodig: [Node.js](https://nodejs.org) 20.9 of nieuwer, een gratis [Sanity-account](https://www.sanity.io) en een gratis [Vercel-account](https://vercel.com).

### 1. Sanity-project

Het Sanity-project bestaat al: **project ID `x8mag45o`**, dataset **production**. Deze waarden staan als standaard in `src/sanity/env.ts`, dus je hoeft ze nergens in te vullen. Kijk wel even na op <https://www.sanity.io/manage> (tab **Datasets**) dat de dataset echt `production` heet en op **Public** staat. De website leest enkel gepubliceerde inhoud zonder wachtwoord; drafts blijven altijd privé.

### 2. Project lokaal klaarzetten

```bash
git clone https://github.com/TuurdeMuur/KTKH-website.git
cd KTKH-website
npm install
cp .env.example .env.local
```

Open `.env.local` en vul enkel het geheim in (een lange willekeurige tekst die je zelf kiest, bv. gemaakt met `openssl rand -hex 32`):

```
SANITY_REVALIDATE_SECRET=<geheim>
```

### 3. Lokaal toegang geven (CORS)

De Studio draait in de browser en moet met Sanity mogen praten. Voeg je lokale adres toe:

1. <https://www.sanity.io/manage> → jouw project → **API** → **CORS origins** → **Add CORS origin**.
2. Vul `http://localhost:3000` in en vink **Allow credentials** aan.

### 4. Starten

```bash
npm run dev
```

- Website: <http://localhost:3000>
- CMS: <http://localhost:3000/studio>

Maak eerst een paar leden aan (en klik op **Publiceren**), daarna een voorstelling.

### 5. Online zetten met Vercel

1. Ga naar <https://vercel.com/new> en importeer de GitHub-repo `KTKH-website`.
2. Voeg bij **Environment Variables** `SANITY_REVALIDATE_SECRET` toe (dezelfde waarde als in `.env.local`). Project-ID en dataset hoeven niet.
3. Klik op **Deploy**. Je krijgt een adres zoals `ktkh-website.vercel.app` (later kan je je eigen domeinnaam koppelen bij *Settings → Domains*).
4. Voeg dat adres (en later je eigen domein) ook toe als **CORS origin** in Sanity, zoals in stap 3, met **Allow credentials** aangevinkt.

### 6. Webhook: wijzigingen meteen online

De website bewaart pagina's in een cache en vernieuwt die sowieso elk uur (zo schuift een gespeeld stuk vanzelf naar het archief). Om wijzigingen **meteen** te tonen na publiceren:

1. <https://www.sanity.io/manage> → jouw project → **API** → **Webhooks** → **Create webhook**.
2. Vul in:
   - **Name**: Website vernieuwen
   - **URL**: `https://<jouw-site>/api/revalidate`
   - **Dataset**: production
   - **Trigger on**: Create, Update en Delete
   - **Filter**: `_type in ["voorstelling", "speler"]`
   - **Projection**: `{_type}`
   - **HTTP method**: POST
   - **Secret**: dezelfde tekst als `SANITY_REVALIDATE_SECRET`
3. Opslaan. Klaar.

### 7. Leden uitnodigen

Administrators zien in de Studio bovenaan een tab **Beheerders** met uitleg over de rollen en een knop die rechtstreeks naar het ledenbeheer van Sanity gaat. Of handmatig: <https://www.sanity.io/manage> → jouw project → **Members** → **Invite members**. Geef leden de rol **Editor**: dan kunnen ze inhoud toevoegen en publiceren, maar geen instellingen wijzigen. (Het gratis plan van Sanity laat een beperkt aantal gebruikers toe; check de actuele limiet op hun prijspagina.)

---

## Hoe zit de code in elkaar?

```
sanity.config.ts                 Instellingen van het CMS
src/
  sanity/
    schemaTypes/                 De "formulieren" in het CMS
      voorstelling.ts
      speler.ts
      index.ts                   Hier voeg je nieuwe soorten inhoud toe
    components/
      SpelersChecklistInput.tsx  Spelerskeuze met aanvinkvakjes
    structure.ts                 Het menu links in het CMS
    lib/
      queries.ts                 GROQ-queries (komend / archief / detail)
      client.ts                  Verbinding met Sanity + cache
  lib/speeldata.ts               Datumlogica (do/vr/za, komend of voorbij)
  app/
    (site)/                      De publieke website
      page.tsx                   Homepagina
      archief/page.tsx           Archief
      voorstellingen/[slug]/     Detailpagina
    studio/                      Het CMS op /studio
    api/revalidate/route.ts      Webhook-ontvanger
  components/                    Header, footer, poster, detailweergave
```

### Iets nieuws toevoegen (bv. nieuws of sponsors)

1. Maak een nieuw schema in `src/sanity/schemaTypes/` (kijk naar `speler.ts` als voorbeeld) en voeg het toe in `index.ts`.
2. Voeg het toe aan het menu in `src/sanity/structure.ts` en aan de lijst in `sanity.config.ts` (`templates`).
3. Schrijf een query in `src/sanity/lib/queries.ts` en maak een pagina in `src/app/(site)/`.

Stijl aanpassen (kleuren, lettertypes) doe je bovenaan in `src/app/globals.css`. Het logo (kroon, lijntjes) staat als SVG in `src/components/Logo.tsx`; de lettertypes zijn Helvetica/Arial, Cookie ("Sinds 1907") en Arial Rounded (met Nunito als webvervanger).

## Branches

- `main`: wat online staat (koppel Vercel aan deze branch voor productie).
- `develop`: werkversie. Nieuwe features gaan via een pull request naar `develop`, en van `develop` naar `main` wanneer alles klaar is. Vercel maakt voor elke branch automatisch een testversie (preview).
