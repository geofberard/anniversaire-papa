import { useState } from 'react'
import { Box, Button, Card, CardContent, Chip, Stack, Typography } from '@mui/material'
import { CelebrationRounded, FlightTakeoffRounded, RestaurantRounded, ViewInArRounded } from '@mui/icons-material'
import { recordGiftChoice } from '../telemetry/recordAttempt'

type Gift = 'new-york' | 'bayonne-3d'
type Props = { step: number }
const choiceKey = 'anniversaire-papa-choice-v2'

function readChoice(): Gift | null {
  try {
    const saved = window.localStorage.getItem(choiceKey)
    return saved === 'new-york' || saved === 'bayonne-3d' ? saved : null
  } catch {
    return null
  }
}

export function GiftChoice({ step }: Props) {
  const [choice, setChoice] = useState<Gift | null>(readChoice)

  function choose(gift: Gift) {
    setChoice(gift)
    try { window.localStorage.setItem(choiceKey, gift) } catch { /* Storage can be disabled. */ }
    void recordGiftChoice(
      step,
      gift === 'new-york' ? 'Retour à Times Square — New York' : 'Grand Buffet de Bayonne et imprimante 3D',
    )
  }

  return (
    <>
      <Chip icon={<CelebrationRounded />} label="Toutes les énigmes résolues" color="secondary" variant="outlined" sx={{ mb: 3 }} />
      <Typography component="h1" variant="h2" sx={{ fontSize: { xs: '2.8rem', sm: '4.4rem' }, lineHeight: 1.08, mb: 2 }}>
        La surprise, c’est <span className="highlight">toi qui choisis.</span>
      </Typography>
      <Typography color="text.secondary" variant="h6" sx={{ fontWeight: 400, maxWidth: 650, mb: 5, lineHeight: 1.6 }}>
        Joyeux 70 ans, Papa ! Deux belles aventures t’attendent. Laquelle te fait le plus envie ?
      </Typography>
      <Box className="gift-grid">
        <Card className={`gift-card gift-new-york ${choice === 'new-york' ? 'gift-selected' : ''}`} elevation={0}>
          <CardContent sx={{ p: 3.5, '&:last-child': { pb: 3.5 }, display: 'flex', flexDirection: 'column', height: '100%' }}>
            <Box className="gift-icon"><FlightTakeoffRounded fontSize="large" /></Box>
            <Typography variant="h4" component="h2" fontWeight={800} sx={{ mt: 3, mb: 1 }}>Retour à Times Square</Typography>
            <Typography color="text.secondary" sx={{ mb: 4, flexGrow: 1 }}>
              Retrouver les lumières de Times Square qui t’avaient tant émerveillé, et vivre un nouveau voyage à New York.
            </Typography>
            <Button variant={choice === 'new-york' ? 'contained' : 'outlined'} onClick={() => choose('new-york')} fullWidth aria-pressed={choice === 'new-york'}>
              {choice === 'new-york' ? 'Mon choix : New York' : 'Je choisis New York'}
            </Button>
          </CardContent>
        </Card>
        <Card className={`gift-card gift-bayonne ${choice === 'bayonne-3d' ? 'gift-selected' : ''}`} elevation={0}>
          <CardContent sx={{ p: 3.5, '&:last-child': { pb: 3.5 }, display: 'flex', flexDirection: 'column', height: '100%' }}>
            <Stack direction="row" spacing={1}><Box className="gift-icon"><RestaurantRounded fontSize="large" /></Box><Box className="gift-icon"><ViewInArRounded fontSize="large" /></Box></Stack>
            <Typography variant="h4" component="h2" fontWeight={800} sx={{ mt: 3, mb: 1 }}>Bayonne & création</Typography>
            <Typography color="text.secondary" sx={{ mb: 4, flexGrow: 1 }}>
              Un repas au Grand Buffet de Bayonne, puis une imprimante 3D pour donner vie à toutes tes idées.
            </Typography>
            <Button variant={choice === 'bayonne-3d' ? 'contained' : 'outlined'} onClick={() => choose('bayonne-3d')} fullWidth aria-pressed={choice === 'bayonne-3d'}>
              {choice === 'bayonne-3d' ? 'Mon choix : Bayonne & 3D' : 'Je choisis Bayonne & 3D'}
            </Button>
          </CardContent>
        </Card>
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
