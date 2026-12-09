import { describe, it, expect } from 'vitest'
import { importActivities } from './activityImporter.js'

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
