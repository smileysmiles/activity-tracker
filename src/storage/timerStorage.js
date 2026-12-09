const DB_NAME = 'activity-tracker'
const DB_VERSION = 1
const STORE_NAME = 'timer'
const STATE_KEY = 'state'

function openDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION)

    request.onupgradeneeded = () => {
      const db = request.result

      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME)
      }
    }

    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}

export async function saveTimerState(state) {
  const db = await openDatabase()

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, 'readwrite')
    const store = transaction.objectStore(STORE_NAME)

    transaction.oncomplete = () => {
      db.close()
      resolve()
    }

    transaction.onabort = () => {
      db.close()
      reject(transaction.error)
    }

    store.put(state, STATE_KEY)
  })
}

export async function loadTimerState() {
  const db = await openDatabase()

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, 'readonly')
    const request = transaction.objectStore(STORE_NAME).get(STATE_KEY)

    request.onsuccess = () => resolve(request.result ?? null)
    request.onerror = () => reject(request.error)
    transaction.oncomplete = () => db.close()
    transaction.onabort = () => db.close()
  })
}

export async function saveActivities(activities) {
  const db = await openDatabase()

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, 'readwrite')

    transaction.oncomplete = () => {
      db.close()
      resolve()
    }

    transaction.onabort = () => {
      db.close()
      reject(transaction.error)
    }

    transaction.objectStore(STORE_NAME).put(activities, 'activities')
  })
}

export async function loadActivities() {
  const db = await openDatabase()

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, 'readonly')
    const request = transaction.objectStore(STORE_NAME).get('activities')

    request.onsuccess = () => resolve(request.result ?? null)
    request.onerror = () => reject(request.error)

    transaction.oncomplete = () => db.close()
    transaction.onabort = () => db.close()
  })
}

export async function saveConfiguration(configuration) {
  const db = await openDatabase()

  return new Promise((resolve, reject) => {
    const transaction = db.transaction('timer', 'readwrite')
    const store = transaction.objectStore('timer')

    store.put(configuration, 'configuration')

    transaction.oncomplete = () => {
      db.close()
      resolve()
    }

    transaction.onabort = () => {
      db.close()
      reject(transaction.error)
    }
  })
}

export async function loadConfiguration() {
  const db = await openDatabase()

  return new Promise((resolve, reject) => {
    const transaction = db.transaction('timer', 'readonly')
    const store = transaction.objectStore('timer')
    const request = store.get('configuration')

    request.onsuccess = () => {
      resolve(request.result ?? null)
    }

    request.onerror = () => reject(request.error)

    transaction.oncomplete = () => db.close()
    transaction.onabort = () => db.close()
  })
}
