import {blokTekst} from './blokTekst'
import {homepagina} from './homepagina'
import {instellingen} from './instellingen'
import {overOns} from './overOns'
import {speler} from './speler'
import {voorstelling} from './voorstelling'

// Nieuwe soorten inhoud (bv. nieuws, sponsors) voeg je hier toe.
export const schemaTypes = [voorstelling, speler, homepagina, overOns, instellingen, blokTekst]

/** Documenten waarvan er maar één bestaat (geen "nieuw" of "verwijderen"). */
export const singletonTypes = new Set(['homepagina', 'overOns', 'instellingen'])
