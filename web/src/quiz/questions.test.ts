import { describe, expect, it } from 'vitest'
import { questions } from './questions'

describe('questions configuration', () => {
  it('should contain usable questions with unique identifiers', () => {
    expect(questions.length).toBeGreaterThan(0)
    expect(new Set(questions.map((question) => question.id)).size).toBe(questions.length)

    for (const question of questions) {
      expect(question.id.trim()).not.toBe('')
      expect(question.text.trim()).not.toBe('')
      expect(question.answers.length).toBeGreaterThan(0)
      expect(question.answers.every((answer) => answer.trim().length > 0)).toBe(true)
      expect(question.images.every((image) => image.length > 0 && !image.startsWith('/'))).toBe(true)
    }
  })
})
