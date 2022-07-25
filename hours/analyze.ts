import fs from 'fs'
import path from 'path'
import { stringify } from 'csv-stringify/sync'
import { parse } from 'csv-parse/sync'
import type { RawData, Timestamp, DataType } from './types'
import { hasTimestamp } from './utils/same-elements'

const preview = (arr: any[]) => console.log(arr.slice(0, 2))

// fixed values
const config = {
  json: path.resolve(__dirname, 'khang.json'),
  csv: path.resolve(__dirname, 'khang.csv'),
  columns: ['action', 'date', 'time', 'file'],
}

function parseJSON(filename: string): RawData {
  const buffer = fs.readFileSync(filename).toString()
  return JSON.parse(buffer)
}

function parseCSV(filename: string): Timestamp[] {
  const buffer = fs.readFileSync(filename).toString()
  return parse(buffer, { columns: config.columns })
}

/**
 * since JSON is unstable due to formatting issues, the single source
 * of truth will be the CSV. However since it's easier to take
 * scripted inputs from JSON, JSON will be the data getter, and CSV
 * will be the persister.
 */
function retrieveData() {
  /**
   * read both JSON and CSV
   */
  const json = parseJSON(config.json)
  return new Data(json)
  /**
   * add new records from JSON to CSV
   */
}

function stringifyCSV(data: RawData) {
  const result = stringify(data.timestamps, {
    quote: true,
    columns: config.columns,
  })
  return result
}

function sortByDate(a: Timestamp, b: Timestamp): number {
  if (a.date < b.date) return -1
  if (a.time < b.time) return -1
  return 1
}

class Data {
  schema: string
  title: string
  description: string
  timestamps: Timestamp[]
  targets: Record<DataType, string>

  constructor(data: RawData) {
    this.title = data.title
    this.description = data.description
    this.timestamps = data.timestamps
    this.timestamps.sort(sortByDate)
    this.schema = data.schema
    this.targets = config
  }

  export(): RawData {
    return {
      schema: this.schema,
      title: this.title,
      description: this.description,
      timestamps: this.timestamps,
    }
  }

  stringify(dataType: DataType) {
    const data = this.export()
    if (dataType === 'json') {
      return JSON.stringify(data, null, 2)
    }
    if (dataType === 'csv') {
      return stringifyCSV(data)
    }
  }

  summarize() {
    const length = this.timestamps.length
    const recents = this.timestamps.slice(length - 10, length)
    const lines = stringifyCSV({
      ...this,
      timestamps: recents,
    })
    console.debug(lines)
  }

  print(dataType: DataType) {
    console.debug(this.stringify(dataType))
  }

  save(dataType: DataType) {
    fs.writeFileSync(this.targets[dataType], this.stringify(dataType))
  }
}

const data = retrieveData()

/**
 * extract unique files
 */
const unique = (arr: string[]): string[] => Array.from(new Set(arr))
const allFiles = data.timestamps
  .filter((t) => t.file.includes('modtree'))
  .map((t) => t.file)
const files = unique(allFiles).slice(0, 1)

const filesWithTimestamps = files.map((f) => {
  return {
    file: f,
    timestamps: data.timestamps
      .filter((t) => t.file === f)
      .map((t) => {
        console.log(t.date, t.time)
        const date = new Date(`${t.date} ${t.time}`)
        console.log(date.getTime() / 1000)
      }),
  }
})
