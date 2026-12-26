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
    <Card elevation={0} className={`question-card${question.text ? ' question-card-with-text' : ''}${question.text && question.images.length ? ' question-card-split' : ''}`}>
      <CardContent sx={{ p: { xs: 2.5, sm: 3 }, '&:last-child': { pb: { xs: 2.5, sm: 3 } } }}>
        {question.text && (
          <Box className="question-prompt">
            <Typography color="secondary.main" fontWeight={800} letterSpacing=".15em" fontSize={12} sx={{ mb: 1 }}>
              Enigme Nº {String(number).padStart(2, '0')}
            </Typography>
            <Typography component="h1" variant="h3" sx={{ fontSize: { xs: '1.8rem', sm: '2.2rem' }, lineHeight: 1.16, whiteSpace: 'pre-line', mb: question.images.length ? 2 : 3 }}>
              {question.text}
            </Typography>
          </Box>
        )}
        {question.images.length > 0 && (
          <Box className={`question-images${question.presentation ? ` question-images-${question.presentation}` : ''}`} sx={{ mb: 2 }}>
            {question.images.map((image, index) => (
              <Box component="img" src={image.startsWith('https://') ? image : `${import.meta.env.BASE_URL}${image.replace(/^\//, '')}`} alt={`Indice visuel ${index + 1} pour la question ${number}`} key={`${image}-${index}`} />
            ))}
          </Box>
        )}
        {!correct ? (
          <Box component="form" className="question-answer" onSubmit={submit} noValidate>
            <Stack spacing={1.5}>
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
          <Stack className="question-answer" spacing={2} alignItems="flex-start">
            <Alert severity="success" icon={<CheckCircleRounded />}>Bien joué ! La question suivante t’attend.</Alert>
            <Button variant="contained" endIcon={<ArrowForwardRounded />} onClick={onComplete}>
              Continuer
            </Button>
          </Stack>
        )}
      </CardContent>
    </Card>
  )
}
