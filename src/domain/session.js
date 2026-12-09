export function createSession(activity, startTime = Date.now()) {
  if (!Number.isFinite(startTime)) {
    throw new Error('Invalid start time')
  }

  return {
    id: crypto.randomUUID(),
    activityId: activity.id,
    activityName: activity.name,
    activityType: activity.type,
    startTime,
    endTime: null,
  }
}

export function endSession(session, endTime = Date.now()) {
  if (session.endTime !== null) {
    throw new Error('Session already completed')
  }

  if (!Number.isFinite(endTime) || endTime < session.startTime) {
    throw new Error('Invalid end time')
  }

  return {
    ...session,
    endTime,
  }
}

export function getDuration(session, now = Date.now()) {
  return Math.max(0, (session.endTime ?? now) - session.startTime)
}
