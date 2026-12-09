import { describe, it, expect } from 'vitest'
import { createActivity, ActivityType } from './activity.js'
import { createTimerState, startActivity, stopActivity } from './timer.js'
import { createTimerPolicy } from './timerPolicy.js'

const kaizen = createActivity('kaizen', 'Kaizen')
const pirateDad = createActivity('pirate-dad', 'Pirate Dad')
const treadmill = createActivity('treadmill', 'Treadmill', ActivityType.SECONDARY)

describe('Timer Engine', () => {
  it('INV-01: permits only one active primary activity', () => {
    let state = createTimerState()

    state = startActivity(state, kaizen, 1000)
    state = startActivity(state, pirateDad, 2000)

    expect(state.activeSessions).toHaveLength(1)
    expect(state.activeSessions[0].activityId).toBe('pirate-dad')
  })

  it('INV-01: permits concurrent secondary activities', () => {
    let state = createTimerState()

    state = startActivity(state, kaizen, 1000)
    state = startActivity(state, treadmill, 2000)

    expect(state.activeSessions).toHaveLength(2)
  })

  it('INV-01: switching primary preserves secondary activity', () => {
    let state = createTimerState()

    state = startActivity(state, kaizen, 1000)
    state = startActivity(state, treadmill, 2000)
    state = startActivity(state, pirateDad, 3000)

    expect(state.activeSessions.map((s) => s.activityId)).toEqual(['treadmill', 'pirate-dad'])
  })

  it('INV-01: prevents duplicate active sessions', () => {
    let state = createTimerState()

    state = startActivity(state, kaizen, 1000)
    state = startActivity(state, kaizen, 2000)

    expect(state.activeSessions).toHaveLength(1)
    expect(state.history).toHaveLength(0)
  })

  it('INV-02: rejects an end time before the start time', () => {
    const state = startActivity(createTimerState(), kaizen, 2000)

    expect(() => stopActivity(state, kaizen.id, 1000)).toThrow('Invalid end time')
  })

  it('INV-03: preserves history when switching activities', () => {
    let state = createTimerState()

    state = startActivity(state, kaizen, 1000)
    state = startActivity(state, pirateDad, 5000)

    expect(state.history).toHaveLength(1)
    expect(state.history[0].activityId).toBe('kaizen')
    expect(state.history[0].startTime).toBe(1000)
    expect(state.history[0].endTime).toBe(5000)
  })

  it('INV-01: stopping exercise preserves primary activity', () => {
    let state = createTimerState()

    state = startActivity(state, kaizen, 1000)
    state = startActivity(state, treadmill, 2000)
    state = stopActivity(state, treadmill.id, 3000)

    expect(state.activeSessions).toHaveLength(1)
    expect(state.activeSessions[0].activityId).toBe('kaizen')
    expect(state.history).toHaveLength(1)
  })
})

describe('INV-11 - Minimum Session Duration', () => {
  const policy = createTimerPolicy(60)
  const primary = createActivity('work', 'Work')
  const secondary = createActivity('exercise', 'Exercise', 'secondary')
  const other = createActivity('learning', 'Learning')

  it('discards sessions below the minimum duration', () => {
    let state = createTimerState()

    state = startActivity(state, primary, 0)
    state = stopActivity(state, primary.id, 59000, policy)

    expect(state.history).toHaveLength(0)
    expect(state.activeSessions).toHaveLength(0)
  })

  it('retains sessions at the minimum duration', () => {
    let state = createTimerState()

    state = startActivity(state, primary, 0)
    state = stopActivity(state, primary.id, 60000, policy)

    expect(state.history).toHaveLength(1)
  })

  it('discards short sessions when switching activities', () => {
    let state = createTimerState()

    state = startActivity(state, primary, 0)
    state = startActivity(state, other, 30000, policy)

    expect(state.history).toHaveLength(0)
    expect(state.activeSessions).toHaveLength(1)
    expect(state.activeSessions[0].activityId).toBe(other.id)
  })

  it('applies the minimum to secondary activities', () => {
    let state = createTimerState()

    state = startActivity(state, secondary, 0)
    state = stopActivity(state, secondary.id, 10000, policy)

    expect(state.history).toHaveLength(0)
  })

  it('preserves concurrent activities when discarding a session', () => {
    let state = createTimerState()

    state = startActivity(state, primary, 0)
    state = startActivity(state, secondary, 0)
    state = stopActivity(state, primary.id, 10000, policy)

    expect(state.history).toHaveLength(0)
    expect(state.activeSessions).toHaveLength(1)
    expect(state.activeSessions[0].activityId).toBe(secondary.id)
  })

  it('retains short sessions when the restriction is disabled', () => {
    let state = createTimerState()

    state = startActivity(state, primary, 0)
    state = stopActivity(state, primary.id, 1000, createTimerPolicy(0))

    expect(state.history).toHaveLength(1)
  })
})
