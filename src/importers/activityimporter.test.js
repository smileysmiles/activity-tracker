import { describe, it, expect } from 'vitest'
import { importActivities } from './activityImporter.js'
import { importConfiguration } from './activityImporter.js'

describe('Activity Importer', () => {
  it('imports valid activity definitions', () => {
    const json = JSON.stringify({
      activities: [
        { id: 'kaizen', name: 'Kaizen', type: 'primary' },
        { id: 'exercise', name: 'Exercise', type: 'secondary' },
      ],
    })

    const activities = importActivities(json)

    expect(activities).toHaveLength(2)
    expect(activities[0].id).toBe('kaizen')
    expect(activities[1].type).toBe('secondary')
  })

  it('INV-07: rejects missing activities array', () => {
    expect(() => importActivities('{}')).toThrow('Configuration must contain an activities array')
  })

  it('INV-07: rejects duplicate activity identities', () => {
    const json = JSON.stringify({
      activities: [
        { id: 'kaizen', name: 'Kaizen' },
        { id: 'kaizen', name: 'Duplicate' },
      ],
    })

    expect(() => importActivities(json)).toThrow('Duplicate activity identity: kaizen')
  })

  it('INV-07: rejects invalid activity types', () => {
    const json = JSON.stringify({
      activities: [{ id: 'exercise', name: 'Exercise', type: 'invalid' }],
    })

    expect(() => importActivities(json)).toThrow('Invalid activity type')
  })

  it('INV-07: rejects invalid activity identity', () => {
    const json = JSON.stringify({
      activities: [{ id: '', name: 'Kaizen' }],
    })

    expect(() => importActivities(json)).toThrow('Activity requires a valid identity')
  })
})

describe('Timer Configuration Import', () => {
  it('imports a configured minimum session duration', () => {
    const config = importConfiguration(
      JSON.stringify({
        minimumSessionSeconds: 120,
        activities: [],
      }),
    )

    expect(config.policy.minimumSessionSeconds).toBe(120)
  })

  it('defaults to 60 seconds for existing configurations', () => {
    const config = importConfiguration(
      JSON.stringify({
        activities: [],
      }),
    )

    expect(config.policy.minimumSessionSeconds).toBe(60)
  })

  it('supports disabling the minimum duration', () => {
    const config = importConfiguration(
      JSON.stringify({
        minimumSessionSeconds: 0,
        activities: [],
      }),
    )

    expect(config.policy.minimumSessionSeconds).toBe(0)
  })

  it('rejects invalid minimum session duration', () => {
    expect(() =>
      importConfiguration(
        JSON.stringify({
          minimumSessionSeconds: -1,
          activities: [],
        }),
      ),
    ).toThrow('Invalid minimum session duration')
  })
})
