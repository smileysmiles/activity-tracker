<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { createActivity, ActivityType } from './domain/activity.js'
import { getDuration } from './domain/session.js'
import { createTimerController } from './timerController.js'
import { summariseSessions } from './domain/reporting.js'
import { exportMarkdown } from './exporters/markdownExporter.js'
import { importConfiguration as parseConfiguration } from './importers/activityImporter.js'
import { loadActivities, loadConfiguration, saveConfiguration } from './storage/timerStorage.js'

const controller = createTimerController()

const activities = ref([
  createActivity('kaizen-intelligence', 'Kaizen Intelligence'),
  createActivity('kaizen-lab', 'Kaizen Lab'),
  createActivity('pirate-dad', 'Pirate Dad'),
  createActivity('learning', 'Learning'),
  createActivity('platform-engineering', 'Platform Engineering'),
  createActivity('personal', 'Personal'),
  createActivity('career', 'Career and Finance'),
  createActivity('gaming', 'Gaming'),
  createActivity('exercise', 'Exercise', ActivityType.SECONDARY),
])

const state = ref(controller.getState())
const now = ref(Date.now())
const ready = ref(false)
const busy = ref(false)
const error = ref('')

let clock

onMounted(async () => {
  try {
    state.value = await controller.initialise()

    const configuration = await loadConfiguration()

    if (configuration) {
      controller.setPolicy(configuration.policy)
      activities.value = configuration.activities
    } else {
      const savedActivities = await loadActivities()

      if (savedActivities) {
        activities.value = savedActivities
      }
    }

    ready.value = true
  } catch (err) {
    error.value = err.message
  }

  clock = setInterval(() => {
    now.value = Date.now()
  }, 1000)
})

onUnmounted(() => clearInterval(clock))

const primaryActivities = computed(() =>
  activities.value.filter((a) => a.type === ActivityType.PRIMARY),
)

const secondaryActivities = computed(() =>
  activities.value.filter((a) => a.type === ActivityType.SECONDARY),
)

function isActive(activityId) {
  return state.value.activeSessions.some((s) => s.activityId === activityId)
}

async function toggleActivity(activity) {
  if (!ready.value || busy.value) return

  busy.value = true
  error.value = ''

  try {
    state.value = isActive(activity.id)
      ? await controller.stop(activity.id)
      : await controller.start(activity)

    now.value = Date.now()
  } catch (err) {
    error.value = err.message
  } finally {
    busy.value = false
  }
}

function formatDuration(milliseconds) {
  const seconds = Math.floor(milliseconds / 1000)
  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  const remaining = seconds % 60

  return [hours, minutes, remaining].map((value) => String(value).padStart(2, '0')).join(':')
}

async function importConfiguration(event) {
  const file = event.target.files?.[0]

  if (!file || !ready.value || busy.value) return

  busy.value = true
  error.value = ''

  try {
    if (state.value.activeSessions.length > 0) {
      throw new Error('Stop active sessions before importing configuration')
    }

    const configuration = parseConfiguration(await file.text())

    await saveConfiguration(configuration)

    controller.setPolicy(configuration.policy)
    activities.value = configuration.activities
  } catch (err) {
    error.value = err.message
  } finally {
    busy.value = false
    event.target.value = ''
  }
}

function exportDailyReport() {
  const today = new Date()

  const from = new Date(today)
  from.setHours(0, 0, 0, 0)

  const to = new Date(from)
  to.setDate(to.getDate() + 1)

  const date = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, '0'),
    String(today.getDate()).padStart(2, '0'),
  ].join('-')

  const report = summariseSessions(state.value.history, from.getTime(), to.getTime())

  const markdown = exportMarkdown(report, date)

  const blob = new Blob([markdown], {
    type: 'text/markdown;charset=utf-8',
  })

  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')

  link.href = url
  link.download = `${date}.md`
  link.click()

  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
</script>

<template>
  <main class="dashboard">
    <h1>Activity Tracker</h1>
    <p class="subtitle">Track time. Learn. Improve.</p>
    <label>
      Import activity configuration:
      <input type="file" accept=".json" :disabled="!ready || busy" @change="importConfiguration" />
    </label>

    <button :disabled="!ready || busy" @click="exportDailyReport">Export Daily Report</button>

    <p v-if="error" class="error">{{ error }}</p>
    <p v-if="!ready && !error">Loading...</p>

    <h2>Active Sessions</h2>

    <div v-if="!state.activeSessions.length" class="empty">No active sessions</div>

    <div v-for="session in state.activeSessions" :key="session.id" class="session">
      <span>{{ session.activityName }}</span>
      <strong>
        {{ formatDuration(getDuration(session, now)) }}
      </strong>
    </div>

    <h2>Activities</h2>

    <div class="activity-grid">
      <button
        v-for="activity in primaryActivities"
        :key="activity.id"
        :class="{ active: isActive(activity.id) }"
        :disabled="!ready || busy"
        @click="toggleActivity(activity)"
      >
        {{ activity.name }}
        <small>{{ isActive(activity.id) ? 'Stop' : 'Start' }}</small>
      </button>
    </div>

    <h2>Concurrent Activities</h2>

    <div class="activity-grid">
      <button
        v-for="activity in secondaryActivities"
        :key="activity.id"
        :class="{ active: isActive(activity.id) }"
        :disabled="!ready || busy"
        @click="toggleActivity(activity)"
      >
        {{ activity.name }}
        <small>{{ isActive(activity.id) ? 'Stop' : 'Start' }}</small>
      </button>
    </div>

    <h2>Recent Sessions</h2>

    <div
      v-for="session in state.history.slice(-10).reverse()"
      :key="session.id"
      class="history-row"
    >
      <span>{{ session.activityName }}</span>
      <span>{{ formatDuration(getDuration(session)) }}</span>
    </div>
  </main>
</template>

<style>
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  background: #14171c;
  color: #e5e7eb;
  font-family: system-ui, sans-serif;
}

.dashboard {
  max-width: 1000px;
  margin: auto;
  padding: 32px;
}

.subtitle,
.empty {
  color: #9ca3af;
}

h2 {
  margin-top: 30px;
  font-size: 18px;
}

.activity-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
  gap: 12px;
}

button {
  min-height: 95px;
  padding: 16px;
  border: 1px solid #374151;
  border-radius: 8px;
  background: #222832;
  color: white;
  font-size: 16px;
  cursor: pointer;
}

button:hover {
  background: #303948;
}

button.active {
  background: #166534;
  border-color: #22c55e;
}

button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

button small {
  display: block;
  margin-top: 8px;
  opacity: 0.7;
}

.session,
.history-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px;
  margin-bottom: 8px;
  background: #222832;
  border-radius: 8px;
}

.session strong {
  color: #4ade80;
  font-size: 28px;
  font-variant-numeric: tabular-nums;
}

.error {
  color: #f87171;
}
</style>
