import { describe, it, expect } from 'vitest'
import { exportMarkdown } from './markdownExporter.js'

const report = {
  primaryTotal: 7200000,
  secondaryTotal: 1800000,
  activities: [
    {
      activityId: 'learning',
      name: 'Learning',
      type: 'primary',
      duration: 7200000,
      sessions: 2,
    },
    {
      activityId: 'exercise',
      name: 'Exercise',
      type: 'secondary',
      duration: 1800000,
      sessions: 1,
    },
  ],
}

describe('Markdown Exporter', () => {
  it('generates Obsidian frontmatter', () => {
    const markdown = exportMarkdown(report, '2026-12-09')

    expect(markdown).toContain('type: activity-report')
    expect(markdown).toContain('date: 2026-12-09')
    expect(markdown).toContain('primary-minutes: 120')
    expect(markdown).toContain('secondary-minutes: 30')
  })

  it('generates separate activity totals', () => {
    const markdown = exportMarkdown(report, '2026-12-09')

    expect(markdown).toContain('Primary activity: 2h 0m')
    expect(markdown).toContain('Secondary activity: 0h 30m')
  })

  it('generates activity table rows', () => {
    const markdown = exportMarkdown(report, '2026-12-09')

    expect(markdown).toContain('| Learning | primary | 2h 0m | 2 |')
    expect(markdown).toContain('| Exercise | secondary | 0h 30m | 1 |')
  })

  it('escapes table delimiters in activity names', () => {
    const modifiedReport = {
      ...report,
      activities: [
        {
          ...report.activities[0],
          name: 'Learning | Development',
        },
      ],
    }

    const markdown = exportMarkdown(modifiedReport, '2026-12-09')

    expect(markdown).toContain('Learning \\| Development')
  })

  it('supports empty reports', () => {
    const markdown = exportMarkdown(
      {
        primaryTotal: 0,
        secondaryTotal: 0,
        activities: [],
      },
      '2026-12-09',
    )

    expect(markdown).toContain('primary-minutes: 0')
    expect(markdown).toContain('secondary-minutes: 0')
  })

  it('uses consistent rounding for properties and displayed totals', () => {
    const markdown = exportMarkdown(
      {
        primaryTotal: 90000,
        secondaryTotal: 45000,
        activities: [],
      },
      '2026-12-09',
    )

    expect(markdown).toContain('primary-minutes: 2')
    expect(markdown).toContain('secondary-minutes: 1')
    expect(markdown).toContain('Primary activity: 0h 2m')
    expect(markdown).toContain('Secondary activity: 0h 1m')
  })
})
