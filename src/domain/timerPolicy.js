export const DEFAULT_MINIMUM_SESSION_SECONDS = 60

export function createTimerPolicy(minimumSessionSeconds = DEFAULT_MINIMUM_SESSION_SECONDS) {
  if (!Number.isSafeInteger(minimumSessionSeconds) || minimumSessionSeconds < 0) {
    throw new Error('Invalid minimum session duration')
  }

  return Object.freeze({
    minimumSessionSeconds,
  })
}
