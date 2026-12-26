// @vitest-environment-options {"url":"https://geofberard.github.io/anniversaire-papa/"}
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { GiftChoice } from './GiftChoice'

beforeEach(() => { vi.stubGlobal('fetch', vi.fn().mockResolvedValue({})); vi.stubEnv('PROD', true) })
afterEach(() => { cleanup(); window.localStorage.clear(); vi.unstubAllGlobals(); vi.unstubAllEnvs() })

describe('GiftChoice', () => {
  it('should present both gift options and remember a changeable choice', () => {
    render(<GiftChoice step={3} />)

    expect(screen.getByRole('heading', { name: /Retour à Times Square/ })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Gastronomie & création/ })).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Je choisis New York' }))
    expect(screen.getByRole('button', { name: 'Mon choix : New York' })).toHaveAttribute('aria-pressed', 'true')
    expect(window.localStorage.getItem('anniversaire-papa-choice-v2')).toBe('new-york')
    const first = vi.mocked(fetch).mock.calls[0][1]?.body as URLSearchParams
    expect(Object.fromEntries(first)).toMatchObject({
      step: '3', questionId: 'choix-cadeau', answer: 'Retour à Times Square — New York', accepted: 'true',
    })

    fireEvent.click(screen.getByRole('button', { name: "Je choisis Narbonne & l'imprimante 3D" }))
    expect(screen.getByRole('button', { name: 'Mon choix : Narbonne & 3D' })).toHaveAttribute('aria-pressed', 'true')
    expect(window.localStorage.getItem('anniversaire-papa-choice-v2')).toBe('narbonne-3d')
    const second = vi.mocked(fetch).mock.calls[1][1]?.body as URLSearchParams
    expect(Object.fromEntries(second)).toMatchObject({
      step: '3', questionId: 'choix-cadeau', answer: 'Les Grands Buffets de Narbonne et imprimante 3D', accepted: 'true',
    })
    expect(second.get('sessionId')).toBe(first.get('sessionId'))
  })

  it('keeps an existing selection made before the city correction', () => {
    window.localStorage.setItem('anniversaire-papa-choice-v2', 'bayonne-3d')
    render(<GiftChoice step={3} />)

    expect(screen.getByRole('button', { name: 'Mon choix : Narbonne & 3D' })).toHaveAttribute('aria-pressed', 'true')
  })
})
