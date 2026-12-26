import { useState } from 'react'
import { Box, Button, Card, CardContent, Chip, Stack, Typography } from '@mui/material'
import { CelebrationRounded, FlightTakeoffRounded, RestaurantRounded, ViewInArRounded } from '@mui/icons-material'
import content from '../gifts.json'
import { recordGiftChoice } from '../telemetry/recordAttempt'

type Props = { step: number }
type GiftIcon = keyof typeof icons
type Gift = {
  id: string
  title: string
  description: string
  icons: GiftIcon[]
  buttonLabel: string
  selectedButtonLabel: string
  trackingLabel: string
}

const icons = {
  flight: FlightTakeoffRounded,
  restaurant: RestaurantRounded,
  creation3d: ViewInArRounded,
}
const gifts: Gift[] = content.gifts as Gift[]
const choiceKey = 'anniversaire-papa-choice-v2'

function readChoice(): string | null {
  try {
    const saved = window.localStorage.getItem(choiceKey)
    // Keep selections made before the city name was corrected.
    const id = saved === 'bayonne-3d' ? 'narbonne-3d' : saved
    return gifts.some((gift) => gift.id === id) ? id : null
  } catch {
    return null
  }
}

export function GiftChoice({ step }: Props) {
  const [choice, setChoice] = useState(readChoice)

  function choose(gift: Gift) {
    setChoice(gift.id)
    try { window.localStorage.setItem(choiceKey, gift.id) } catch { /* Storage can be disabled. */ }
    void recordGiftChoice(step, gift.trackingLabel)
  }

  return (
    <>
      <Chip icon={<CelebrationRounded />} label="Toutes les énigmes résolues" color="secondary" variant="outlined" sx={{ mb: 1.5, alignSelf: 'flex-start' }} />
      <Typography component="h1" variant="h2" sx={{ fontSize: { xs: '2.5rem', sm: '3.2rem' }, lineHeight: 1.08, mb: 1 }}>
        La surprise, c’est <span className="highlight">toi qui choisis.</span>
      </Typography>
      <Typography color="text.secondary" variant="h6" sx={{ fontWeight: 400, maxWidth: 650, mb: 2.5, lineHeight: 1.4 }}>
        Joyeux 70 ans, Papa ! Deux belles aventures t’attendent. Laquelle te fait le plus envie ?
      </Typography>
      <Box className="gift-grid">
        {gifts.map((gift, index) => {
          const selected = choice === gift.id
          return (
            <Card key={gift.id} className={`gift-card ${index % 2 === 1 ? 'gift-card-alt' : ''} ${selected ? 'gift-selected' : ''}`} elevation={0}>
              <CardContent sx={{ p: 2.5, '&:last-child': { pb: 2.5 }, display: 'flex', flexDirection: 'column', height: '100%' }}>
                <Stack direction="row" spacing={1}>
                  {gift.icons.map((name, iconIndex) => {
                    const Icon = icons[name]
                    return <Box key={`${name}-${iconIndex}`} className="gift-icon"><Icon fontSize="large" /></Box>
                  })}
                </Stack>
                <Typography variant="h4" component="h2" fontWeight={800} sx={{ mt: 1.5, mb: 1 }}>{gift.title}</Typography>
                <Typography color="text.secondary" sx={{ mb: 2, flexGrow: 1 }}>{gift.description}</Typography>
                <Button variant={selected ? 'contained' : 'outlined'} onClick={() => choose(gift)} fullWidth aria-pressed={selected}>
                  {selected ? gift.selectedButtonLabel : gift.buttonLabel}
                </Button>
              </CardContent>
            </Card>
          )
        })}
      </Box>
      {choice && (
        <Box role="status" className="choice-confirmation">
          <Typography fontWeight={800}>Quel beau choix ! ✦</Typography>
          <Typography color="text.secondary" fontSize={14}>
            Ton choix est gardé sur cet appareil et nous est transmis si la connexion le permet. Tu peux encore changer d’avis.
          </Typography>
        </Box>
      )}
    </>
  )
}
