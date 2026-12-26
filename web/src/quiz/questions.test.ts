import { describe, expect, it } from 'vitest'
import { isAcceptedAnswer } from './answers'
import { questions } from './questions'

describe('questions configuration', () => {
  it('should contain usable questions with unique identifiers', () => {
    expect(questions.length).toBeGreaterThan(0)
    expect(new Set(questions.map((question) => question.id)).size).toBe(questions.length)

    for (const question of questions) {
      expect(question.id.trim()).not.toBe('')
      expect(question.text.trim() || question.images.length > 0).toBeTruthy()
      expect(question.answers.length).toBeGreaterThan(0)
      expect(question.answers.every((answer) => answer.trim().length > 0)).toBe(true)
      expect(question.images.every((image) => image.length > 0 && !image.startsWith('/'))).toBe(true)
      expect(!question.presentation || ['filmstrip', 'contain'].includes(question.presentation)).toBe(true)
    }
  })

  it('should accept the dialogue clue or the film title for the silent sequence', () => {
    const filmQuestion = questions.find((question) => question.id === 'souvenir-film-pere-fils')

    expect(filmQuestion?.text).toBe('')
    expect(filmQuestion?.images).toHaveLength(2)
    expect(isAcceptedAnswer('Parole', filmQuestion!.answers)).toBe(true)
    expect(isAcceptedAnswer('L’arme fatale 3', filmQuestion!.answers)).toBe(true)
  })

  it('should place the hospital image before the film sequence and accept its line', () => {
    const hospitalIndex = questions.findIndex((question) => question.id === 'souvenir-scene-hopital')
    const hospitalQuestion = questions[hospitalIndex]

    expect(hospitalIndex).toBe(1)
    expect(questions[hospitalIndex + 1].id).toBe('souvenir-septieme-compagnie')
    expect(hospitalQuestion.text).toBe('')
    expect(hospitalQuestion.images).toEqual(['images/scene-hopital.png'])
    expect(isAcceptedAnswer('Qu est ce qu il dit', hospitalQuestion.answers)).toBe(true)
  })

  it('should accept both lines for the additional image', () => {
    const sceneQuestion = questions.find((question) => question.id === 'souvenir-septieme-compagnie')

    expect(sceneQuestion?.text).toBe('')
    expect(sceneQuestion?.images).toEqual(['images/scene-septieme-compagnie.png'])
    expect(isAcceptedAnswer('Écartez-vous, on va manœuvrer', sceneQuestion!.answers)).toBe(true)
    expect(isAcceptedAnswer("C'est dû à l'ail ?", sceneQuestion!.answers)).toBe(true)
    expect(questions.at(-2)?.id).toBe('souvenir-film-pere-fils')
  })

  it('should accept the four wire and button formulations', () => {
    const wireQuestion = questions.find((question) => question.id === 'souvenir-fils-boutons')

    expect(wireQuestion?.images).toEqual(['images/scene-fils-boutons.png'])
    expect(wireQuestion?.presentation).toBe('contain')
    for (const answer of wireQuestion!.answers) {
      expect(isAcceptedAnswer(answer, wireQuestion!.answers)).toBe(true)
    }
    expect(questions.at(-2)?.id).toBe('souvenir-film-pere-fils')
  })

  it('should accept priorité for the fencing image without showing the answer in the question', () => {
    const fencingQuestion = questions.find((question) => question.id === 'souvenir-escrime-priorite')

    expect(fencingQuestion?.text).toBe('')
    expect(fencingQuestion?.images).toEqual(['images/escrime.jpg'])
    expect(isAcceptedAnswer('Priorite', fencingQuestion!.answers)).toBe(true)
    expect(questions.at(-2)?.id).toBe('souvenir-film-pere-fils')
  })
})
