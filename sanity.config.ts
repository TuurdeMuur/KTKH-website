'use client'

/**
 * Configuratie van de Sanity Studio (het CMS), bereikbaar op /studio.
 */
import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {nlNLLocale} from '@sanity/locale-nl-nl'

import {apiVersion, dataset, projectId} from './src/sanity/env'
import {schemaTypes} from './src/sanity/schemaTypes'
import {structure} from './src/sanity/structure'

export default defineConfig({
  name: 'ktkh',
  title: 'KTKH',
  basePath: '/studio',
  projectId,
  dataset,
  schema: {
    types: schemaTypes,
    // "Nieuw document"-knop bovenaan: enkel voorstellingen en spelers.
    templates: (templates) =>
      templates.filter(({schemaType}) => ['voorstelling', 'speler'].includes(schemaType)),
  },
  plugins: [
    structureTool({structure, title: 'Inhoud'}),
    nlNLLocale(),
    // Vision is een tool om rechtstreeks queries te testen; enkel nuttig voor ontwikkelaars.
    visionTool({defaultApiVersion: apiVersion, title: 'Queries (technisch)'}),
  ],
})
