import { describe, expect, it } from 'vitest'
import { isAcceptedAnswer, normalizeAnswer } from './answers'

describe('normalizeAnswer', () => {
  it('should ignore accents, punctuation, casing and repeated spaces', () => {
    expect(normalizeAnswer('  L’ŒUVRE,  à   Paris ! ')).toBe('l oeuvre a paris')
  })
})

describe('isAcceptedAnswer', () => {
  it('should accept any configured alternative', () => {
    expect(isAcceptedAnswer('4', ['quatre', '4'])).toBe(true)
  })

  it('should accept a small typo and transposition', () => {
    expect(isAcceptedAnswer('Parsi', ['Paris'])).toBe(true)
    expect(isAcceptedAnswer('Les grand buffet de Narbonne', ['Les Grands Buffets de Narbonne'])).toBe(true)
  })

  it('should reject a different answer even if it is short', () => {
    expect(isAcceptedAnswer('5', ['4'])).toBe(false)
    expect(isAcceptedAnswer('Lyon', ['Paris'])).toBe(false)
  })

  it('should reject a distant answer and an empty answer', () => {
    expect(isAcceptedAnswer('un autre endroit', ['Les Grands Buffets de Narbonne'])).toBe(false)
    expect(isAcceptedAnswer('   ', ['Paris'])).toBe(false)
  })
})
