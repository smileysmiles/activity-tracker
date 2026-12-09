import { describe, it, expect } from 'vitest'
import { summariseSessions } from './reporting.js'

function session(id, type, startTime, endTime) {
  return {
    activityId: id,
    activityName: id,
    activityType: type,
    startTime,
    endTime,
  }
}

describe('Activity Reporting', () => {
  it('INV-06: derives duration from timestamps', () => {
    const sessions = [session('kaizen', 'primary', 1000, 5000)]

    const report = summariseSessions(sessions, 0, 10000)

    expect(report.primaryTotal).toBe(4000)
  })

  it('INV-06: aggregates sessions for the same activity', () => {
    const sessions = [
      session('kaizen', 'primary', 1000, 3000),
      session('kaizen', 'primary', 5000, 8000),
    ]

    const report = summariseSessions(sessions, 0, 10000)

    expect(report.activities).toHaveLength(1)
    expect(report.activities[0].duration).toBe(5000)
    expect(report.activities[0].sessions).toBe(2)
  })

  it('INV-10: separates concurrent activity totals', () => {
    const sessions = [
      session('kaizen', 'primary', 1000, 5000),
      session('exercise', 'secondary', 2000, 4000),
    ]

    const report = summariseSessions(sessions, 0, 10000)

    expect(report.primaryTotal).toBe(4000)
    expect(report.secondaryTotal).toBe(2000)
  })

  it('INV-06: clips sessions to reporting boundaries', () => {
    const sessions = [session('kaizen', 'primary', 1000, 9000)]

    const report = summariseSessions(sessions, 3000, 7000)

    expect(report.primaryTotal).toBe(4000)
  })

  it('INV-06: excludes sessions outside the period', () => {
    const sessions = [session('kaizen', 'primary', 1000, 2000)]

    const report = summariseSessions(sessions, 3000, 7000)

    expect(report.primaryTotal).toBe(0)
    expect(report.activities).toHaveLength(0)
  })

  it('excludes incomplete sessions', () => {
    const sessions = [session('kaizen', 'primary', 1000, null)]

    const report = summariseSessions(sessions, 0, 10000)

    expect(report.activities).toHaveLength(0)
  })

  it('rejects an invalid reporting period', () => {
    expect(() => summariseSessions([], 5000, 1000)).toThrow('Invalid reporting period')
  })

  it('INV-05: preserves identity following activity rename', () => {
    const sessions = [
      session('kaizen', 'primary', 1000, 2000),
      {
        ...session('kaizen', 'primary', 3000, 4000),
        activityName: 'Kaizen Intelligence',
      },
    ]

    const report = summariseSessions(sessions, 0, 10000)

    expect(report.activities).toHaveLength(1)
    expect(report.activities[0].activityId).toBe('kaizen')
    expect(report.activities[0].duration).toBe(2000)
  })
})
