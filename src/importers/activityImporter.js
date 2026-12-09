import { createActivity } from '../domain/activity.js'
import { createTimerPolicy } from '../domain/timerPolicy.js'

export function importActivities(json) {
  const data = JSON.parse(json)

  if (!Array.isArray(data.activities)) {
    throw new Error('Configuration must contain an activities array')
  }

  const activities = data.activities.map((activity) =>
    createActivity(activity.id, activity.name, activity.type),
  )

  const ids = new Set()

  for (const activity of activities) {
    if (ids.has(activity.id)) {
      throw new Error(`Duplicate activity identity: ${activity.id}`)
    }

    ids.add(activity.id)
  }

  return activities
}

export function importConfiguration(json) {
  const data = JSON.parse(json)

  return {
    activities: importActivities(json),
    policy: createTimerPolicy(data.minimumSessionSeconds),
  }
}
