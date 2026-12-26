import content from './questions.json'

export type Question = {
  id: string
  text: string
  images: string[]
  answers: string[]
}

export const questions: Question[] = content.questions
