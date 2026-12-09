import { createTimerState, startActivity, stopActivity } from './domain/timer.js'

import { loadTimerState, saveTimerState } from './storage/timerStorage.js'

import { createTimerPolicy } from './domain/timerPolicy.js'

export function createTimerController() {
  let state = createTimerState()
  let pending = Promise.resolve()
  let policy = createTimerPolicy()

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
        const nextState = startActivity(state, activity, Date.now(), policy)
        await saveTimerState(nextState)
        state = nextState
        return state
      })
    },

    stop(activityId) {
      return execute(async () => {
        const nextState = stopActivity(state, activityId, Date.now(), policy)
        await saveTimerState(nextState)
        state = nextState
        return state
      })
    },

    setPolicy(newPolicy) {
      policy = createTimerPolicy(newPolicy.minimumSessionSeconds)
    },
  }
}
