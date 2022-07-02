export type DataType = 'json' | 'csv'

export type RawData = {
  schema: string
  title: string
  description: string
  timestamps: Timestamp[]
}

export type Timestamp = {
  action: 'open' | 'close'
  time: string
  date: string
  file: string
}
