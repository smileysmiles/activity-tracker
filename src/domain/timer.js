import { ActivityType } from './activity.js'
import { createSession, endSession } from './session.js'
import { createTimerPolicy } from './timerPolicy.js'

export function startActivity(state, activity, now = Date.now(), policy = createTimerPolicy(0)) {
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
      completeSession(history, activeSessions[index], now, policy)
      activeSessions.splice(index, 1)
    }
  }

  activeSessions.push(createSession(activity, now))

  return { activeSessions, history }
}

export function stopActivity(state, activityId, now = Date.now(), policy = createTimerPolicy(0)) {
  const session = state.activeSessions.find((session) => session.activityId === activityId)

  if (!session) return state

  const history = [...state.history]

  completeSession(history, session, now, policy)

  return {
    activeSessions: state.activeSessions.filter((session) => session.activityId !== activityId),
    history,
  }
}

export function createTimerState() {
  return {
    activeSessions: [],
    history: [],
  }
}

function completeSession(history, session, now, policy) {
  const completed = endSession(session, now)
  const duration = completed.endTime - completed.startTime

  if (duration >= policy.minimumSessionSeconds * 1000) {
    history.push(completed)
  }
}
