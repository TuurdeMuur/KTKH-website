export const apiVersion = '2025-10-01'

// Het project-ID is niet geheim (het staat ook in elke pagina van de site),
// dus het mag als standaardwaarde in de code staan. Via omgevingsvariabelen kan je het overschrijven,
// bv. om lokaal met een test-dataset te werken.
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'x8mag45o'
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'
