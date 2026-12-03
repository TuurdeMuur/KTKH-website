'use client'

/**
 * Spelerskeuze als checklist met aanvinkvakjes.
 *
 * - Bij een komende voorstelling worden enkel de actieve spelers getoond.
 * - Bij een voorstelling in het verleden (oude stukken invoeren) worden alle spelers getoond.
 * - Met de schakelaar "Toon ook oud-spelers" kan je dat altijd zelf wijzigen.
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
}

type SpelerReferentie = Reference & {_key: string}

const SPELERS_QUERY = `*[_type == "speler" && !(_id in path("drafts.**"))]
  | order(achternaam asc, voornaam asc) {_id, voornaam, achternaam, status, redenNonActief, foto}`

function nieuweKey() {
  return Math.random().toString(36).slice(2, 12)
}

export function SpelersChecklistInput(props: ArrayOfObjectsInputProps) {
  const {onChange, readOnly} = props
  const value = (props.value ?? []) as SpelerReferentie[]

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
    client.fetch<SpelerOptie[]>(SPELERS_QUERY).then(setSpelers).catch(() => setSpelers([]))
  }, [client])

  useEffect(() => {
    laadSpelers()
    // Opnieuw laden als je terugkomt naar dit tabblad (bv. na het toevoegen van een speler).
    window.addEventListener('focus', laadSpelers)
    return () => window.removeEventListener('focus', laadSpelers)
  }, [laadSpelers])

  const geselecteerd = useMemo(() => new Set(value.map((item) => item._ref)), [value])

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
      let nieuw: SpelerReferentie[]
      if (geselecteerd.has(spelerId)) {
        nieuw = value.filter((item) => item._ref !== spelerId)
      } else {
        nieuw = [...value, {_type: 'reference', _ref: spelerId, _key: nieuweKey()}]
      }
      onChange(nieuw.length ? set(nieuw) : unset())
    },
    [geselecteerd, value, onChange],
  )

  if (spelers === null) {
    return (
      <Flex align="center" gap={3} padding={3}>
        <Spinner muted />
        <Text muted size={1}>
          Spelers laden…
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
            placeholder="Zoek een speler…"
            value={zoekterm}
            onChange={(e) => setZoekterm(e.currentTarget.value)}
          />
        </Box>
        <Flex as="label" align="center" gap={2}>
          <Switch checked={toonOudSpelers} onChange={() => setToonOudSpelers((v) => !v)} />
          <Text size={1}>Toon ook oud-spelers</Text>
        </Flex>
      </Flex>

      <Text size={1} muted>
        {geselecteerd.size === 0
          ? 'Nog niemand aangevinkt.'
          : `${geselecteerd.size} speler${geselecteerd.size === 1 ? '' : 's'} aangevinkt.`}
      </Text>

      {zichtbaar.length === 0 ? (
        <Card padding={4} radius={2} tone="caution" border>
          <Text size={1}>
            Geen spelers gevonden. Staat iemand er niet bij? Voeg de speler toe bij &quot;Spelers&quot; en
            klik daar op &quot;Publiceren&quot;.
          </Text>
        </Card>
      ) : (
        <Grid gridTemplateColumns={[1, 2, 3]} gap={2}>
          {zichtbaar.map((s) => {
            const aan = geselecteerd.has(s._id)
            const naam = [s.voornaam, s.achternaam].filter(Boolean).join(' ') || 'Naamloos'
            const foto = s.foto?.asset
              ? imageBuilder.image(s.foto).width(80).height(80).fit('crop').url()
              : undefined
            return (
              <Card
                key={s._id}
                as="label"
                padding={2}
                radius={2}
                border
                tone={aan ? 'positive' : 'default'}
                style={{cursor: readOnly ? 'default' : 'pointer'}}
              >
                <Flex align="center" gap={3}>
                  <Checkbox checked={aan} readOnly={readOnly} onChange={() => !readOnly && toggle(s._id)} />
                  <Avatar src={foto} initials={initialen(s)} size={1} />
                  <Stack gap={2} flex={1}>
                    <Text size={1} weight={aan ? 'semibold' : 'regular'} textOverflow="ellipsis">
                      {naam}
                    </Text>
                    {s.status === 'nonactief' && (
                      <Text size={0} muted>
                        {s.redenNonActief === 'overleden' ? 'Overleden' : 'Gestopt'}
                      </Text>
                    )}
                  </Stack>
                </Flex>
              </Card>
            )
          })}
        </Grid>
      )}
    </Stack>
  )
}

function initialen(s: SpelerOptie) {
  return `${s.voornaam?.[0] ?? ''}${s.achternaam?.[0] ?? ''}`.toUpperCase() || '?'
}
