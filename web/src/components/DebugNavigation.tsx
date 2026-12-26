import { Box, Button, Paper, Stack, Typography } from '@mui/material'
import { questions } from '../quiz/questions'

type Props = {
  currentStep: number
  onNavigate: (step: number) => void
}

export function DebugNavigation({ currentStep, onNavigate }: Props) {
  const pages = [
    { step: -1, label: 'Début' },
    ...questions.map((_, index) => ({ step: index, label: String(index + 1) })),
    { step: questions.length, label: 'Cadeaux' },
  ]

  return (
    <Box className="debug-navigation">
      <Box component="button" type="button" className="debug-reveal" aria-label="Afficher la navigation de débogage" />
      <Paper
        component="nav"
        className="debug-panel"
        aria-label="Navigation de débogage"
        elevation={8}
        sx={{
          maxWidth: 900,
          mx: 'auto',
          p: 1,
          borderRadius: 4,
          bgcolor: '#263b4a',
          border: '1px solid rgba(255,255,255,.14)',
        }}
      >
        <Typography color="secondary.main" fontSize={11} fontWeight={800} letterSpacing=".12em" sx={{ px: 1.5, pb: 0.75 }}>
          MODE DÉBOGAGE · ALLER À
        </Typography>
        <Stack direction="row" spacing={0.75} sx={{ overflowX: 'auto', pb: 0.25 }}>
          {pages.map(({ step, label }) => (
            <Button
              key={step}
              onClick={() => onNavigate(step)}
              aria-label={step >= 0 && step < questions.length ? `Question ${label}` : label}
              aria-current={currentStep === step ? 'page' : undefined}
              sx={{
                flexShrink: 0,
                minWidth: step >= 0 && step < questions.length ? 48 : 76,
                minHeight: 44,
                px: 1.5,
                borderRadius: 999,
                color: currentStep === step ? 'primary.contrastText' : 'text.secondary',
                bgcolor: currentStep === step ? 'primary.main' : 'transparent',
                '&:hover': { bgcolor: currentStep === step ? 'primary.light' : 'rgba(255,255,255,.1)' },
              }}
            >
              {label}
            </Button>
          ))}
        </Stack>
      </Paper>
    </Box>
  )
}
