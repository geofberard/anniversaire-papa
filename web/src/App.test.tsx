import { afterEach, describe, expect, it } from 'vitest'
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import App from './App'
import { questions } from './quiz/questions'

afterEach(() => { cleanup(); window.localStorage.clear() })

describe('App', () => {
  it('should start at the introduction and then open the first question', () => {
    render(<App />)

    expect(screen.getByRole('heading', { name: /70 ans, Papa. Le plus beau reste à vivre/ })).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Commencer la chasse' }))
    expect(screen.getByText(questions[0].text)).toBeInTheDocument()
    expect(window.localStorage.getItem('anniversaire-papa-progress-v8')).toBe('0')
  })

  it('should resume at a saved question', () => {
    window.localStorage.setItem('anniversaire-papa-progress-v8', '0')
    render(<App />)

    expect(screen.getByText(questions[0].text)).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Commencer la chasse' })).not.toBeInTheDocument()
  })

  it('should navigate between questions in development and persist the selected step', () => {
    render(<App />)

    const navigation = screen.getByRole('navigation', { name: 'Navigation de débogage' })
    fireEvent.click(within(navigation).getByRole('button', { name: 'Question 3' }))

    expect(screen.getByRole('img', { name: 'Indice visuel 1 pour la question 3' })).toBeInTheDocument()
    expect(window.localStorage.getItem('anniversaire-papa-progress-v8')).toBe('2')

    fireEvent.click(within(navigation).getByRole('button', { name: 'Question 1' }))
    expect(screen.getByText(questions[0].text)).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'Indice visuel 1 pour la question 1' })).toHaveAttribute('src', '/images/sudoku-neuf-centres.svg')
    expect(window.localStorage.getItem('anniversaire-papa-progress-v8')).toBe('0')

    fireEvent.click(within(navigation).getByRole('button', { name: 'Cadeaux' }))
    expect(screen.getByRole('heading', { name: /La surprise, c’est toi qui choisis/ })).toBeInTheDocument()
    expect(window.localStorage.getItem('anniversaire-papa-progress-v8')).toBe(String(questions.length))

    fireEvent.click(within(navigation).getByRole('button', { name: 'Début' }))
    expect(screen.getByRole('heading', { name: /70 ans, Papa. Le plus beau reste à vivre/ })).toBeInTheDocument()
    expect(window.localStorage.getItem('anniversaire-papa-progress-v8')).toBe('-1')
  })

  it('should reveal the gifts after the final question', () => {
    window.localStorage.setItem('anniversaire-papa-progress-v8', String(questions.length - 1))
    render(<App />)

    fireEvent.change(screen.getByRole('textbox', { name: 'Ta réponse' }), { target: { value: questions.at(-1)!.answers[0] } })
    fireEvent.click(screen.getByRole('button', { name: 'Vérifier ma réponse' }))
    fireEvent.click(screen.getByRole('button', { name: 'Continuer' }))

    expect(screen.getByRole('heading', { name: /La surprise, c’est toi qui choisis/ })).toBeInTheDocument()
  })
})
