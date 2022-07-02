import fs from 'fs'
import path from 'path'
import { stringify } from 'csv-stringify/sync'
import type { RawData, Timestamp, DataType } from './types'

// fixed values
const config = {
  json: path.resolve(__dirname, 'khang.json'),
  csv: path.resolve(__dirname, 'khang.csv'),
}

function parseJSON(filename: string) {
  var buffer = fs.readFileSync(filename).toString()
  return JSON.parse(buffer)
}

function stringifyCSV(data: RawData) {
  var result = stringify(data.timestamps, {
    quote: true,
    columns: ['action', 'date', 'time', 'file'],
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

  constructor(source: string) {
    const data = parseJSON(source)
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
    var data = this.export()
    if (dataType === 'json') {
      return JSON.stringify(data, null, 2)
    }
    if (dataType === 'csv') {
      return stringifyCSV(data)
    }
  }

  print(dataType: DataType) {
    console.debug(this.stringify(dataType))
  }

  save(dataType: DataType) {
    fs.writeFileSync(this.targets[dataType], this.stringify(dataType))
  }
}

const data = new Data(config.json)
data.print('csv')

data.save('json')
data.save('csv')
