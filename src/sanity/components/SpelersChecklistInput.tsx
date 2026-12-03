'use client'

/**
 * Spelerskeuze als checklist met aanvinkvakjes.
 *
 * - Bij een komende voorstelling worden enkel de actieve spelers getoond.
 * - Bij een voorstelling in het verleden (oude stukken invoeren) worden alle spelers getoond.
 * - Met de schakelaar "Toon ook oud-leden" kan je dat altijd zelf wijzigen.
 */
import {useCallback, useEffect, useMemo, useState} from 'react'
import {
  type ArrayOfObjectsInputProps,
  type Reference,
  set,
  unset,
  useClient,
  useFormValue,
} from 'sanity'
import {Avatar, Box, Card, Checkbox, Flex, Grid, Spinner, Stack, Switch, Text, TextInput} from '@sanity/ui'
import {SearchIcon} from '@sanity/icons/Search'
import {AddIcon} from '@sanity/icons/Add'
import {IntentLink} from 'sanity/router'
import {createImageUrlBuilder} from '@sanity/image-url'

import {apiVersion} from '../env'
import {isVoorbij} from '../../lib/speeldata'

type SpelerOptie = {
  _id: string
  voornaam?: string
  achternaam?: string
  status?: 'actief' | 'nonactief'
  redenNonActief?: 'gestopt' | 'overleden'
  foto?: {asset?: {_ref: string}}
  /** true als de speler enkel als concept bestaat (nog niet gepubliceerd) */
  concept?: boolean
}

/** Eén lid van de cast: verwijzing naar de speler + (optioneel) de rol in dit stuk. */
type CastLid = {_key: string; _type: 'castlid'; speler?: Reference; rol?: string}

// Ook concepten ophalen, zodat we kunnen tonen dat een speler eerst gepubliceerd moet worden.
const SPELERS_QUERY = `*[_type == "speler"]
  | order(achternaam asc, voornaam asc) {_id, voornaam, achternaam, status, redenNonActief, foto}`

/** Voegt gepubliceerde versies en concepten samen tot één lijst (concept wint voor naam/foto). */
function samenvoegen(docs: SpelerOptie[]): SpelerOptie[] {
  const perId = new Map<string, SpelerOptie>()
  for (const doc of docs) {
    const isConcept = doc._id.startsWith('drafts.')
    const id = isConcept ? doc._id.slice('drafts.'.length) : doc._id
    const bestaand = perId.get(id)
    if (isConcept) {
      perId.set(id, {...doc, _id: id, concept: bestaand ? false : true})
    } else if (bestaand) {
      perId.set(id, {...bestaand, concept: false})
    } else {
      perId.set(id, {...doc, concept: false})
    }
  }
  return [...perId.values()].sort(
    (a, b) =>
      (a.achternaam ?? '').localeCompare(b.achternaam ?? '', 'nl') ||
      (a.voornaam ?? '').localeCompare(b.voornaam ?? '', 'nl'),
  )
}

function nieuweKey() {
  return Math.random().toString(36).slice(2, 12)
}

export function SpelersChecklistInput(props: ArrayOfObjectsInputProps) {
  const {onChange, readOnly} = props
  const value = (props.value ?? []) as CastLid[]

  const client = useClient({apiVersion})
  const imageBuilder = useMemo(() => createImageUrlBuilder(client), [client])
  const eersteSpeeldag = useFormValue(['eersteSpeeldag']) as string | undefined
  const isOudStuk = eersteSpeeldag ? isVoorbij(eersteSpeeldag) : false

  const [spelers, setSpelers] = useState<SpelerOptie[] | null>(null)
  const [toonOudSpelers, setToonOudSpelers] = useState(isOudStuk)
  const [zoekterm, setZoekterm] = useState('')

  // Als de datum verandert naar het verleden, toon dan automatisch iedereen.
  useEffect(() => setToonOudSpelers(isOudStuk), [isOudStuk])

  const laadSpelers = useCallback(() => {
    client.fetch<SpelerOptie[]>(SPELERS_QUERY).then((docs) => setSpelers(samenvoegen(docs))).catch(() => setSpelers([]))
  }, [client])

  useEffect(() => {
    laadSpelers()
    // Opnieuw laden als je terugkomt naar dit tabblad (bv. na het toevoegen van een speler).
    window.addEventListener('focus', laadSpelers)
    return () => window.removeEventListener('focus', laadSpelers)
  }, [laadSpelers])

  const geselecteerd = useMemo(
    () => new Map(value.filter((item) => item.speler?._ref).map((item) => [item.speler!._ref, item])),
    [value],
  )

  const zichtbaar = useMemo(() => {
    if (!spelers) return []
    const term = zoekterm.trim().toLowerCase()
    return spelers.filter((s) => {
      // Al aangevinkte spelers blijven altijd zichtbaar.
      const toegelaten = toonOudSpelers || s.status !== 'nonactief' || geselecteerd.has(s._id)
      const naam = `${s.voornaam ?? ''} ${s.achternaam ?? ''}`.toLowerCase()
      return toegelaten && (!term || naam.includes(term))
    })
  }, [spelers, toonOudSpelers, zoekterm, geselecteerd])

  const toggle = useCallback(
    (spelerId: string) => {
      let nieuw: CastLid[]
      if (geselecteerd.has(spelerId)) {
        nieuw = value.filter((item) => item.speler?._ref !== spelerId)
      } else {
        nieuw = [
          ...value,
          {_type: 'castlid', _key: nieuweKey(), speler: {_type: 'reference', _ref: spelerId}},
        ]
      }
      onChange(nieuw.length ? set(nieuw) : unset())
    },
    [geselecteerd, value, onChange],
  )

  const zetRol = useCallback(
    (key: string, rol: string) => {
      onChange(set(rol, [{_key: key}, 'rol']))
    },
    [onChange],
  )

  if (spelers === null) {
    return (
      <Flex align="center" gap={3} padding={3}>
        <Spinner muted />
        <Text muted size={1}>
          Leden laden…
        </Text>
      </Flex>
    )
  }

  return (
    <Stack gap={3}>
      <Flex gap={3} align="center" wrap="wrap">
        <Box flex={1} style={{minWidth: 200}}>
          <TextInput
            icon={SearchIcon}
            placeholder="Zoek een lid…"
            value={zoekterm}
            onChange={(e) => setZoekterm(e.currentTarget.value)}
          />
        </Box>
        <Flex as="label" align="center" gap={2}>
          <Switch checked={toonOudSpelers} onChange={() => setToonOudSpelers((v) => !v)} />
          <Text size={1}>Toon ook oud-leden</Text>
        </Flex>
      </Flex>

      <Text size={1} muted>
        {geselecteerd.size === 0
          ? 'Nog niemand aangevinkt.'
          : `${geselecteerd.size} ${geselecteerd.size === 1 ? 'speler' : 'spelers'} aangevinkt.`}
      </Text>

      {spelers.length === 0 ? (
        <Card padding={4} radius={2} tone="caution" border>
          <Stack gap={3}>
            <Text size={1} weight="semibold">
              Er zijn nog geen leden.
            </Text>
            <Text size={1}>
              Maak eerst leden aan (via "Actieve leden" in het menu links) en klik telkens op &quot;Publiceren&quot;. Daarna verschijnen ze hier om aan
              te vinken.
            </Text>
          </Stack>
        </Card>
      ) : zichtbaar.length === 0 ? (
        <Card padding={4} radius={2} tone="caution" border>
          <Text size={1}>
            Geen leden gevonden.{' '}
            {!toonOudSpelers && 'Zet "Toon ook oud-leden" aan als je iemand zoekt die niet meer actief is.'}
          </Text>
        </Card>
      ) : (
        <Grid gridTemplateColumns={[1, 2]} gap={2}>
          {zichtbaar.map((s) => {
            const lid = geselecteerd.get(s._id)
            const aan = Boolean(lid)
            // Een speler die nog nooit gepubliceerd werd, kan je nog niet koppelen.
            const uit = Boolean(readOnly) || (s.concept && !aan)
            const naam = [s.voornaam, s.achternaam].filter(Boolean).join(' ') || 'Naamloos'
            const foto = s.foto?.asset
              ? imageBuilder.image(s.foto).width(80).height(80).fit('crop').url()
              : undefined
            return (
              <Card
                key={s._id}
                padding={2}
                radius={2}
                border
                tone={aan ? 'positive' : 'default'}
                style={{opacity: s.concept && !aan ? 0.6 : 1}}
              >
                <Stack gap={2}>
                  <Flex as="label" align="center" gap={3} style={{cursor: uit ? 'default' : 'pointer'}}>
                    <Checkbox checked={aan} disabled={uit} onChange={() => !uit && toggle(s._id)} />
                    <Avatar src={foto} initials={initialen(s)} size={1} />
                    <Stack gap={2} flex={1}>
                      <Text size={1} weight={aan ? 'semibold' : 'regular'} textOverflow="ellipsis">
                        {naam}
                      </Text>
                      {s.concept && (
                        <Text size={0} muted>
                          Nog niet gepubliceerd
                        </Text>
                      )}
                      {s.status === 'nonactief' && (
                        <Text size={0} muted>
                          {s.redenNonActief === 'overleden' ? 'Overleden' : 'Gestopt'}
                        </Text>
                      )}
                    </Stack>
                  </Flex>
                  {lid && (
                    <TextInput
                      fontSize={1}
                      padding={2}
                      placeholder="Rol (optioneel), bv. Kolonel Mosterd"
                      value={lid.rol ?? ''}
                      readOnly={readOnly}
                      onChange={(e) => zetRol(lid._key, e.currentTarget.value)}
                    />
                  )}
                </Stack>
              </Card>
            )
          })}
        </Grid>
      )}

      <Box>
        <IntentLink intent="create" params={{type: 'speler'}} style={{textDecoration: 'none'}} target="_blank">
          <Flex align="center" gap={2}>
            <Text size={1}>
              <AddIcon />
            </Text>
            <Text size={1} weight="medium">
              Nieuw lid aanmaken (opent in een nieuw tabblad)
            </Text>
          </Flex>
        </IntentLink>
      </Box>
    </Stack>
  )
}

function initialen(s: SpelerOptie) {
  return `${s.voornaam?.[0] ?? ''}${s.achternaam?.[0] ?? ''}`.toUpperCase() || '?'
}
