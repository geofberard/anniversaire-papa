import { FormEvent, useState } from 'react'
import { Alert, Box, Button, Card, CardContent, Stack, TextField, Typography } from '@mui/material'
import { ArrowForwardRounded, CheckCircleRounded } from '@mui/icons-material'
import { isAcceptedAnswer } from '../quiz/answers'
import type { Question } from '../quiz/questions'
import { recordAttempt } from '../telemetry/recordAttempt'

type Props = {
  question: Question
  number: number
  onComplete: () => void
}

export function QuestionStage({ question, number, onComplete }: Props) {
  const [answer, setAnswer] = useState('')
  const [correct, setCorrect] = useState(false)
  const [error, setError] = useState(false)

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const accepted = isAcceptedAnswer(answer, question.answers)
    void recordAttempt(number, question.id, answer, accepted)
    if (accepted) {
      setCorrect(true)
      setError(false)
    } else {
      setError(true)
    }
  }

  return (
    <Card elevation={0} className="question-card" sx={{ mt: 4 }}>
      <CardContent sx={{ p: { xs: 3, sm: 5 }, '&:last-child': { pb: { xs: 3, sm: 5 } } }}>
        {question.text && (
          <>
            <Typography color="secondary.main" fontWeight={800} letterSpacing=".15em" fontSize={12} sx={{ mb: 2 }}>
              Enigme Nº {String(number).padStart(2, '0')}
            </Typography>
            <Typography component="h1" variant="h3" sx={{ fontSize: { xs: '2rem', sm: '2.7rem' }, lineHeight: 1.2, whiteSpace: 'pre-line', mb: question.images.length ? 4 : 5 }}>
              {question.text}
            </Typography>
          </>
        )}
        {question.images.length > 0 && (
          <Box className={`question-images${question.presentation ? ` question-images-${question.presentation}` : ''}`} sx={{ mb: 4 }}>
            {question.images.map((image, index) => (
              <Box component="img" src={image.startsWith('https://') ? image : `${import.meta.env.BASE_URL}${image.replace(/^\//, '')}`} alt={`Indice visuel ${index + 1} pour la question ${number}`} key={`${image}-${index}`} />
            ))}
          </Box>
        )}
        {!correct ? (
          <Box component="form" onSubmit={submit} noValidate>
            <Stack spacing={2}>
              <TextField
                label="Ta réponse"
                value={answer}
                onChange={(event) => { setAnswer(event.target.value); setError(false) }}
                placeholder="Écris ta réponse ici…"
                autoComplete="off"
                fullWidth
                autoFocus
                error={error}
                aria-describedby={error ? 'answer-feedback' : undefined}
              />
              {error && <Alert id="answer-feedback" severity="info">Ce n’est pas tout à fait ça. Cherche encore !</Alert>}
              <Button type="submit" variant="contained" endIcon={<ArrowForwardRounded />} disabled={!answer.trim()} sx={{ alignSelf: 'flex-start', px: 3 }}>
                Vérifier ma réponse
              </Button>
            </Stack>
          </Box>
        ) : (
          <Stack spacing={2} alignItems="flex-start">
            <Alert severity="success" icon={<CheckCircleRounded />}>Bien joué ! L’indice suivant t’attend.</Alert>
            <Button variant="contained" endIcon={<ArrowForwardRounded />} onClick={onComplete}>
              Continuer
            </Button>
          </Stack>
        )}
      </CardContent>
    </Card>
  )
}
