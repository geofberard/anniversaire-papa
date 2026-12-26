import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { QuestionStage } from './QuestionStage'

beforeEach(() => vi.stubGlobal('fetch', vi.fn().mockResolvedValue({})))
afterEach(() => { cleanup(); vi.unstubAllGlobals() })

const question = {
  id: 'memory',
  text: 'Quel est ce souvenir ?',
  images: ['images/photo.jpg', 'images/photo-2.jpg'],
  answers: ['Notre voyage à Paris'],
}

describe('QuestionStage', () => {
  it('should display the clue, every image and a disabled submit action until an answer is entered', () => {
    render(<QuestionStage question={question} number={2} onComplete={vi.fn()} />)

    expect(screen.getByText('Quel est ce souvenir ?')).toBeInTheDocument()
    expect(screen.getAllByRole('img')).toHaveLength(2)
    expect(screen.getByRole('button', { name: 'Vérifier ma réponse' })).toBeDisabled()
  })

  it('should keep the player on the question after a wrong answer', () => {
    const onComplete = vi.fn()
    render(<QuestionStage question={question} number={2} onComplete={onComplete} />)

    fireEvent.change(screen.getByRole('textbox', { name: 'Ta réponse' }), { target: { value: 'Londres' } })
    fireEvent.click(screen.getByRole('button', { name: 'Vérifier ma réponse' }))

    expect(screen.getByText(/Ce n’est pas tout à fait ça/)).toBeInTheDocument()
    expect(onComplete).not.toHaveBeenCalled()
    const body = vi.mocked(fetch).mock.calls[0][1]?.body as URLSearchParams
    expect(Object.fromEntries(body)).toMatchObject({
      step: '2', questionId: 'memory', answer: 'Londres', accepted: 'false',
    })
  })

  it('should accept a close answer and continue only after confirmation', () => {
    const onComplete = vi.fn()
    render(<QuestionStage question={question} number={2} onComplete={onComplete} />)

    fireEvent.change(screen.getByRole('textbox', { name: 'Ta réponse' }), { target: { value: 'notre voyage a paris' } })
    fireEvent.click(screen.getByRole('button', { name: 'Vérifier ma réponse' }))

    expect(screen.getByText(/Bien joué/)).toBeInTheDocument()
    expect(onComplete).not.toHaveBeenCalled()
    const body = vi.mocked(fetch).mock.calls[0][1]?.body as URLSearchParams
    expect(body.get('accepted')).toBe('true')
    fireEvent.click(screen.getByRole('button', { name: 'Continuer' }))
    expect(onComplete).toHaveBeenCalledOnce()
  })
})
