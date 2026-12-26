// @vitest-environment-options {"url":"http://localhost:4173/"}
import { afterEach, expect, it, vi } from 'vitest'
import { recordAttempt } from './recordAttempt'

afterEach(() => {
  window.localStorage.clear()
  vi.unstubAllGlobals()
  vi.unstubAllEnvs()
})

it('should not send attempts from a local production preview', async () => {
  const send = vi.fn()
  vi.stubGlobal('fetch', send)
  vi.stubEnv('PROD', true)

  await recordAttempt(1, 'demo', 'Paris', true)

  expect(send).not.toHaveBeenCalled()
  expect(window.localStorage.getItem('anniversaire-papa-session-v1')).toBeNull()
})
