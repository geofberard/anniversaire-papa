const endpoint = 'https://script.google.com/macros/s/AKfycbxQj62LW6t1rnYFkRDFZOjeCJ7mckGDMxJIXKA7NtpisnWcvcOQeHUrtYoqjEy4tqkktQ/exec'
const sessionKey = 'anniversaire-papa-session-v1'

let fallbackSessionId: string | undefined

function sessionId(): string {
  try {
    const saved = window.localStorage.getItem(sessionKey)
    if (saved) return saved

    const created = window.crypto.randomUUID?.() ?? `${Date.now()}-${Math.random()}`
    window.localStorage.setItem(sessionKey, created)
    return created
  } catch {
    fallbackSessionId ??= `${Date.now()}-${Math.random()}`
    return fallbackSessionId
  }
}

/** Sends one attempt without making the treasure hunt depend on the network. */
export async function recordAttempt(step: number, questionId: string, answer: string, accepted: boolean): Promise<void> {
  const hostname = window.location.hostname
  if (
    !import.meta.env.PROD ||
    hostname === 'localhost' ||
    hostname === '127.0.0.1' ||
    hostname === '::1'
  ) return

  const body = new URLSearchParams({
    sessionId: sessionId(),
    step: String(step),
    questionId,
    answer,
    accepted: String(accepted),
  })

  try {
    await fetch(endpoint, { method: 'POST', mode: 'no-cors', body, keepalive: true })
  } catch {
    // Recording is best effort; a network failure must not block the game.
  }
}

/** Uses the same Sheet columns for the final gift selection. */
export function recordGiftChoice(step: number, gift: string): Promise<void> {
  return recordAttempt(step, 'choix-cadeau', gift, true)
}
