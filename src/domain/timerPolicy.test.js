import { describe, it, expect } from 'vitest'
import { createTimerPolicy } from './timerPolicy.js'

describe('Timer Policy', () => {
  it('defaults to 60 seconds', () => {
    expect(createTimerPolicy().minimumSessionSeconds).toBe(60)
  })

  it('supports a configurable minimum duration', () => {
    expect(createTimerPolicy(120).minimumSessionSeconds).toBe(120)
  })

  it('allows the restriction to be disabled', () => {
    expect(createTimerPolicy(0).minimumSessionSeconds).toBe(0)
  })

  it.each([-1, 1.5, '60', null, NaN, Infinity])('rejects invalid configuration: %s', (value) => {
    expect(() => createTimerPolicy(value)).toThrow('Invalid minimum session duration')
  })

  it('creates an immutable policy', () => {
    expect(Object.isFrozen(createTimerPolicy())).toBe(true)
  })
})
