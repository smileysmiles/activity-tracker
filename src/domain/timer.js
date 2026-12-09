import { ActivityType } from './activity.js'
import { createSession, endSession } from './session.js'

export function startActivity(state, activity, now = Date.now()) {
  const activeSessions = [...state.activeSessions]
  const history = [...state.history]

  // Prevent duplicate active sessions.
  if (activeSessions.some((s) => s.activityId === activity.id)) {
    return state
  }

  // Starting a primary activity closes the previous primary.
  if (activity.type === ActivityType.PRIMARY) {
    const index = activeSessions.findIndex((s) => s.activityType === ActivityType.PRIMARY)

    if (index !== -1) {
      history.push(endSession(activeSessions[index], now))
      activeSessions.splice(index, 1)
    }
  }

  activeSessions.push(createSession(activity, now))

  return { activeSessions, history }
}

export function stopActivity(state, activityId, now = Date.now()) {
  const session = state.activeSessions.find((s) => s.activityId === activityId)

  if (!session) {
    return state
  }

  return {
    activeSessions: state.activeSessions.filter((s) => s.activityId !== activityId),
    history: [...state.history, endSession(session, now)],
  }
}

export function createTimerState() {
  return {
    activeSessions: [],
    history: [],
  }
}
