export type DataType = 'json' | 'csv'

type Action = 'open' | 'write' | 'close'

export type RawData = {
  schema: string
  title: string
  description: string
  timestamps: Timestamp[]
}

export type Timestamp = {
  action: Action
  time: string
  date: string
  file: string
}
