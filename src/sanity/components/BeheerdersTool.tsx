'use client'

/**
 * Tool "Beheerders" in de Studio (enkel zichtbaar voor administrators).
 * Het eigenlijke beheer van gebruikers gebeurt bij Sanity zelf; deze pagina legt uit hoe
 * en linkt er rechtstreeks naartoe.
 */
import {Box, Button, Card, Container, Heading, Stack, Text} from '@sanity/ui'
import {LaunchIcon} from '@sanity/icons/Launch'
import {useProjectId} from 'sanity'

export function BeheerdersTool() {
  const projectId = useProjectId()
  const ledenUrl = `https://www.sanity.io/manage/project/${projectId}/members`

  return (
    <Container width={1} padding={5}>
      <Stack gap={5}>
        <Heading as="h1" size={3}>
          Beheerders en leden
        </Heading>
        <Text>
          Wie mag inloggen in het CMS, beheer je bij Sanity. Daar kan je mensen uitnodigen via e-mail, hun rol
          aanpassen of hun toegang weer intrekken.
        </Text>

        <Card padding={4} radius={3} border tone="primary">
          <Stack gap={4}>
            <Text weight="semibold">Welke rol geef je?</Text>
            <Text size={1}>
              <strong>Editor</strong>: kan voorstellingen, spelers en pagina&apos;s toevoegen, aanpassen en
              publiceren. Dit is de juiste rol voor de meeste leden.
            </Text>
            <Text size={1}>
              <strong>Administrator</strong>: kan daarnaast zelf mensen uitnodigen of verwijderen en de
              instellingen van het project wijzigen. Geef deze rol enkel aan het bestuur of de webverantwoordelijke.
            </Text>
            <Text size={1}>
              <strong>Viewer</strong>: kan alles bekijken maar niets wijzigen.
            </Text>
          </Stack>
        </Card>

        <Box>
          <Button
            as="a"
            href={ledenUrl}
            target="_blank"
            rel="noopener noreferrer"
            text="Leden beheren bij Sanity"
            iconRight={LaunchIcon}
            tone="primary"
            padding={4}
          />
        </Box>

        <Text size={1} muted>
          Wie uitgenodigd wordt, krijgt een e-mail van Sanity. Na het aanmaken van een account kan die persoon
          inloggen op deze pagina (/studio). Het aantal gebruikers hangt af van je Sanity-abonnement.
        </Text>
      </Stack>
    </Container>
  )
}
