import { readFileSync } from 'fs'
import { resolve } from 'path'

type Heartbeat = {
  branch: string
  category: string
  created_at: string
  dependencies: string[]
  entity: string
  id: string
  is_write: null
  language: string
  lines: number
  machine_name_id: string
  project: string
  time: number
  type: string
  user_agent_id: string
  user_id: string
}

type Data = {
  user: any
  range: any
  days: {
    date: string
    heartbeats: Heartbeat[]
  }[]
}

const readJSON = (path: string) => {
  return JSON.parse(readFileSync(path, 'utf8'))
}

/**
 * read all data
 */
const data: Data = readJSON(
  resolve(__dirname, 'data/waka/khang-2022-07-25.json')
)

/**
 * extract all heartbeats
 */
const allHeartbeats: Heartbeat[] = data.days.reduce((acc, day) => {
  acc.push(...day.heartbeats)
  return acc
}, [])

/**
 * get all modtree heartbeats
 */
const modtreeHeartbeats = allHeartbeats.filter((x) => x.project === 'modtree')

/**
 * get all entities
 */
const entities = Array.from(new Set(modtreeHeartbeats.map((h) => h.entity)))

const entitiesWithTimes = entities.map((entity) => {
  return {
    entity,
    timestamps: modtreeHeartbeats
      .filter((h) => h.entity === entity)
      .map(({ time, is_write }) => ({ time, is_write })),
  }
})

console.log(entitiesWithTimes)
