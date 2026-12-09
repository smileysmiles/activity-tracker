export function summariseSessions(sessions, from, to) {
  if (!Number.isFinite(from) || !Number.isFinite(to) || to <= from) {
    throw new Error('Invalid reporting period')
  }

  const activities = new Map()

  let primaryTotal = 0
  let secondaryTotal = 0

  for (const session of sessions) {
    if (session.endTime === null) continue

    const start = Math.max(session.startTime, from)
    const end = Math.min(session.endTime, to)

    if (end <= start) continue

    const duration = end - start
    const key = JSON.stringify([session.activityId, session.activityType])

    const summary = activities.get(key) ?? {
      activityId: session.activityId,
      name: session.activityName,
      type: session.activityType,
      duration: 0,
      sessions: 0,
    }

    summary.duration += duration
    summary.sessions += 1

    activities.set(key, summary)

    if (session.activityType === 'primary') {
      primaryTotal += duration
    } else {
      secondaryTotal += duration
    }
  }

  return {
    from,
    to,
    activities: [...activities.values()],
    primaryTotal,
    secondaryTotal,
  }
}
