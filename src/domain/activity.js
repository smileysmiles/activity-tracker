export const ActivityType = Object.freeze({
  PRIMARY: 'primary',
  SECONDARY: 'secondary',
})

export function createActivity(id, name, type = ActivityType.PRIMARY) {
  if (typeof id !== 'string' || !id.trim()) {
    throw new Error('Activity requires a valid identity')
  }

  if (typeof name !== 'string' || !name.trim()) {
    throw new Error('Activity requires a name')
  }

  if (!Object.values(ActivityType).includes(type)) {
    throw new Error('Invalid activity type')
  }

  return Object.freeze({
    id: id.trim(),
    name: name.trim(),
    type,
  })
}
