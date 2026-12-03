// Configuratie voor de Sanity CLI (bv. `npx sanity cors add`, `npx sanity typegen`).
import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'x8mag45o',
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  },
})
