import { useState } from 'react'
import { Box, Button, Chip, Container, CssBaseline, LinearProgress, Stack, ThemeProvider, Typography, createTheme } from '@mui/material'
import { ArrowForwardRounded, AutoAwesomeRounded, RestartAltRounded } from '@mui/icons-material'
import { QuestionStage } from './components/QuestionStage'
import { GiftChoice } from './components/GiftChoice'
import { DebugNavigation } from './components/DebugNavigation'
import { questions } from './quiz/questions'
import './styles.css'

const progressKey = 'anniversaire-papa-progress-v8'

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#ffd594', contrastText: '#1b2634' },
    secondary: { main: '#b7eee0' },
    background: { default: '#111d2b', paper: '#1d3040' },
    text: { primary: '#fffaf1', secondary: '#bacbd1' },
  },
  shape: { borderRadius: 18 },
  typography: {
    fontFamily: '"Trebuchet MS", "Segoe UI", sans-serif',
    h1: { fontWeight: 800, letterSpacing: '-0.055em' },
    h2: { fontWeight: 800, letterSpacing: '-0.045em' },
    h3: { fontWeight: 800, letterSpacing: '-0.04em' },
    button: { fontWeight: 800, textTransform: 'none' },
  },
  components: {
    MuiButton: { styleOverrides: { root: { borderRadius: 14, minHeight: 50 } } },
  },
})

function readProgress(): number {
  try {
    const stored = window.localStorage.getItem(progressKey)
    if (stored === null) return -1
    const saved = Number(stored)
    return Number.isInteger(saved) && saved >= -1 && saved <= questions.length ? saved : -1
  } catch {
    return -1
  }
}

function App() {
  const [step, setStep] = useState(readProgress)

  function goTo(next: number) {
    setStep(next)
    try {
      window.localStorage.setItem(progressKey, String(next))
      if (next === -1) window.localStorage.removeItem('anniversaire-papa-choice-v2')
    } catch { /* Storage can be disabled. */ }
  }

  const completed = Math.max(0, Math.min(step, questions.length))
  const progress = questions.length > 0 ? completed / questions.length * 100 : 100

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box className="site-shell">
        {import.meta.env.DEV && <DebugNavigation currentStep={step} onNavigate={goTo} />}
        <Container maxWidth="md" className="page-container" sx={{ position: 'relative', zIndex: 1 }}>
          <Box component="header" className="site-header">
            <Stack direction="row" alignItems="center" spacing={1.5}>
              <Box className="brand-mark" aria-hidden="true">✦</Box>
              <Typography variant="subtitle1" fontWeight={900}>La grande surprise</Typography>
            </Stack>
            <Chip size="small" variant="outlined" label="ÉDITION 70 ANS" sx={{ borderColor: 'rgba(255,255,255,.25)', letterSpacing: '.12em', fontSize: 10 }} />
          </Box>

          {step === -1 && (
            <Box component="main" className="intro-panel">
              <Box className="orbit orbit-one" aria-hidden="true" />
              <Box className="orbit orbit-two" aria-hidden="true" />
              <Chip icon={<AutoAwesomeRounded />} label="70 ans, une nouvelle aventure" color="primary" variant="outlined" sx={{ mb: 1.5 }} />
              <Typography component="h1" variant="h1" sx={{ fontSize: { xs: '2.8rem', sm: '4.2rem' }, lineHeight: 1.04, maxWidth: 690 }}>
                70 ans, Papa. <span className="highlight">Le plus beau reste à vivre.</span>
              </Typography>
              <Typography variant="h6" color="text.secondary" sx={{ mt: 2, mb: 2.5, maxWidth: 540, lineHeight: 1.4, fontWeight: 400 }}>
                Pour ton anniversaire, on t’a préparé quelques souvenirs à retrouver, des énigmes à déchiffrer… et une belle surprise au bout du chemin.
              </Typography>
              <Button variant="contained" size="large" endIcon={<ArrowForwardRounded />} onClick={() => goTo(0)}>
                Commencer la chasse
              </Button>
              <Typography color="text.secondary" sx={{ mt: 1.5, fontSize: 13 }}>
                {questions.length} {questions.length === 1 ? 'énigme' : 'énigmes'} avant la révélation
              </Typography>
            </Box>
          )}

          {step >= 0 && step < questions.length && (
            <Box component="main" className="question-main">
              <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1.5 }}>
                <Typography color="secondary.main" fontWeight={800} letterSpacing=".12em" fontSize={12}>LE PARCOURS</Typography>
                <Typography color="text.secondary" fontSize={13}>Étape {step + 1} / {questions.length}</Typography>
              </Stack>
              <LinearProgress variant="determinate" value={progress} aria-label="Progression de la chasse" sx={{ height: 7, borderRadius: 20, bgcolor: 'rgba(255,255,255,.13)', '& .MuiLinearProgress-bar': { borderRadius: 20 } }} />
              <QuestionStage key={questions[step].id} question={questions[step]} number={step + 1} onComplete={() => goTo(step + 1)} />
            </Box>
          )}

          {step === questions.length && (
            <Box component="main" className="gift-main">
              <GiftChoice step={questions.length + 1} />
              <Button className="restart-button" variant="text" color="inherit" startIcon={<RestartAltRounded />} onClick={() => goTo(-1)} sx={{ mt: 2, opacity: .7 }}>
                Recommencer l'aventure
              </Button>
            </Box>
          )}

          <Typography component="footer" className="site-footer" color="text.secondary" align="center" sx={{ fontSize: 12, opacity: .7 }}>
            Fait avec amour pour ton anniversaire ✦
          </Typography>
        </Container>
      </Box>
    </ThemeProvider>
  )
}

export default App
