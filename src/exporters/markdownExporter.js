function formatDuration(milliseconds) {
  const minutes = Math.round(milliseconds / 60000)
  const hours = Math.floor(minutes / 60)

  return `${hours}h ${minutes % 60}m`
}

export function exportMarkdown(report, date) {
  const lines = [
    '---',
    'type: activity-report',
    `date: ${date}`,
    `primary-minutes: ${Math.round(report.primaryTotal / 60000)}`,
    `secondary-minutes: ${Math.round(report.secondaryTotal / 60000)}`,
    '---',
    '',
    `# Activity Report - ${date}`,
    '',
    '## Summary',
    '',
    `- Primary activity: ${formatDuration(report.primaryTotal)}`,
    `- Secondary activity: ${formatDuration(report.secondaryTotal)}`,
    '',
    '## Activities',
    '',
    '| Activity | Type | Duration | Sessions |',
    '|---|---|---:|---:|',
  ]

  for (const activity of report.activities) {
    const name = activity.name.replace(/\|/g, '\\|').replace(/[\r\n]+/g, ' ')

    lines.push(
      `| ${name} | ${activity.type} | ${formatDuration(activity.duration)} | ${activity.sessions} |`,
    )
  }

  return lines.join('\n') + '\n'
}
