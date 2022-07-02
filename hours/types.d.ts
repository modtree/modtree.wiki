type DataType = 'json' | 'csv'
type RawData = {
  schema: string
  title: string
  description: string
  timestamps: Timestamp[]
}
type Timestamp = {
  action: 'open' | 'close'
  time: string
  date: string
  file: string
}
