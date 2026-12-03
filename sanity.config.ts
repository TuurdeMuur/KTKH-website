'use client'

/**
 * Configuratie van de Sanity Studio (het CMS), bereikbaar op /studio.
 */
import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {nlNLLocale} from '@sanity/locale-nl-nl'

import {apiVersion, dataset, projectId} from './src/sanity/env'
import {schemaTypes, singletonTypes} from './src/sanity/schemaTypes'
import {structure} from './src/sanity/structure'
import {BeheerdersTool} from './src/sanity/components/BeheerdersTool'
import {UsersIcon} from '@sanity/icons/Users'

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
  // Extra tab "Beheerders" bovenaan, enkel voor administrators.
  tools: (tools, {currentUser}) =>
    currentUser?.roles.some((rol) => rol.name === 'administrator')
      ? [...tools, {name: 'beheerders', title: 'Beheerders', icon: UsersIcon, component: BeheerdersTool}]
      : tools,
  document: {
    // Bij "Over ons" en "Contact" enkel publiceren/terugdraaien, niet dupliceren of verwijderen.
    actions: (acties, {schemaType}) =>
      singletonTypes.has(schemaType)
        ? acties.filter(({action}) => action && ['publish', 'discardChanges', 'restore'].includes(action))
        : acties,
  },
  plugins: [
    structureTool({structure, title: 'Inhoud'}),
    nlNLLocale(),
    // Vision is een tool om rechtstreeks queries te testen; enkel nuttig voor ontwikkelaars.
    visionTool({defaultApiVersion: apiVersion, title: 'Queries (technisch)'}),
  ],
})
