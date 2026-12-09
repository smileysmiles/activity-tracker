import { createTimerState, startActivity, stopActivity } from './domain/timer.js'

import { loadTimerState, saveTimerState } from './storage/timerStorage.js'

export function createTimerController() {
  let state = createTimerState()
  let pending = Promise.resolve()

  function execute(operation) {
    const result = pending.then(operation)
    pending = result.catch(() => {})
    return result
  }

  return {
    initialise() {
      return execute(async () => {
        state = (await loadTimerState()) ?? createTimerState()
        return state
      })
    },

    getState() {
      return state
    },

    start(activity) {
      return execute(async () => {
        const nextState = startActivity(state, activity)
        await saveTimerState(nextState)
        state = nextState
        return state
      })
    },

    stop(activityId) {
      return execute(async () => {
        const nextState = stopActivity(state, activityId)
        await saveTimerState(nextState)
        state = nextState
        return state
      })
    },
  }
}
