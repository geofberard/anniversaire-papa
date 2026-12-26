// @vitest-environment-options {"url":"https://geofberard.github.io/anniversaire-papa/"}
import { afterEach, describe, expect, it, vi } from 'vitest'
import { recordAttempt, recordGiftChoice } from './recordAttempt'

afterEach(() => {
  window.localStorage.clear()
  vi.unstubAllGlobals()
  vi.unstubAllEnvs()
})

describe('recordAttempt', () => {
  it('should send each attempt with a stable session and the answer as form data', async () => {
    const send = vi.fn().mockResolvedValue({})
    vi.stubGlobal('fetch', send)
    vi.stubEnv('PROD', true)

    await recordAttempt(2, 'times-square', '  New York ! ', false)
    await recordAttempt(2, 'times-square', 'Times Square', true)

    expect(send).toHaveBeenCalledTimes(2)
    const [url, options] = send.mock.calls[0]
    const first = options.body as URLSearchParams
    const second = send.mock.calls[1][1].body as URLSearchParams
    expect(url).toMatch(/script\.google\.com\/macros\/s\/.*\/exec$/)
    expect(options).toMatchObject({ method: 'POST', mode: 'no-cors', keepalive: true })
    expect(Object.fromEntries(first)).toMatchObject({
      step: '2', questionId: 'times-square', answer: '  New York ! ', accepted: 'false',
    })
    expect(second.get('accepted')).toBe('true')
    expect(first.get('sessionId')).toBeTruthy()
    expect(second.get('sessionId')).toBe(first.get('sessionId'))
  })

  it('should not interrupt the game if the request fails', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')))
    vi.stubEnv('PROD', true)
    await expect(recordAttempt(1, 'first', 'test', false)).resolves.toBeUndefined()
  })

  it('should skip tracking in local development', async () => {
    const send = vi.fn()
    vi.stubGlobal('fetch', send)
    vi.stubEnv('PROD', false)

    await recordAttempt(1, 'first', 'test', false)

    expect(send).not.toHaveBeenCalled()
    expect(window.localStorage.getItem('anniversaire-papa-session-v1')).toBeNull()
  })

  it('should identify the final gift choice in the same log', async () => {
    const send = vi.fn().mockResolvedValue({})
    vi.stubGlobal('fetch', send)
    vi.stubEnv('PROD', true)

    await recordGiftChoice(3, 'Retour à Times Square — New York')

    const body = send.mock.calls[0][1].body as URLSearchParams
    expect(Object.fromEntries(body)).toMatchObject({
      step: '3', questionId: 'choix-cadeau', answer: 'Retour à Times Square — New York', accepted: 'true',
    })
  })
})
