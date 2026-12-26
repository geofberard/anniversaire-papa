import { afterEach, describe, expect, it } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import App from './App'
import { questions } from './quiz/questions'

afterEach(() => { cleanup(); window.localStorage.clear() })

describe('App', () => {
  it('should start at the introduction and then open the first question', () => {
    render(<App />)

    expect(screen.getByRole('heading', { name: /70 ans, Papa. Le plus beau reste à vivre/ })).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Commencer la chasse' }))
    expect(screen.getByText(questions[0].text)).toBeInTheDocument()
    expect(window.localStorage.getItem('anniversaire-papa-progress-v1')).toBe('0')
  })

  it('should resume at a saved question', () => {
    window.localStorage.setItem('anniversaire-papa-progress-v1', '0')
    render(<App />)

    expect(screen.getByText(questions[0].text)).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Commencer la chasse' })).not.toBeInTheDocument()
  })

  it('should reveal the gifts after the final question', () => {
    window.localStorage.setItem('anniversaire-papa-progress-v1', String(questions.length - 1))
    render(<App />)

    fireEvent.change(screen.getByRole('textbox', { name: 'Ta réponse' }), { target: { value: questions.at(-1)!.answers[0] } })
    fireEvent.click(screen.getByRole('button', { name: 'Vérifier ma réponse' }))
    fireEvent.click(screen.getByRole('button', { name: 'Continuer' }))

    expect(screen.getByRole('heading', { name: /La surprise, c’est toi qui choisis/ })).toBeInTheDocument()
  })
})
