import type { Timestamp } from '../types'

function equalTimestamp(a: Timestamp, b: Timestamp) {
  const equal = Object.entries(a).map(([key, value]) => b[key] === value)
  return equal.every(Boolean)
}

export function sameTimestamps(actual: Timestamp[], expected: Timestamp[]) {
  let flag = true
  /**
   * remaining denotes the values remaining in the `actual` array
   */
  const remaining = expected.reduce((remaining, expectedElement) => {
    if (remaining === null) return remaining
    const index = remaining.findIndex((actualElement) =>
      /**
       * make use of jest's deep equality check here
       * note that if it fails, the entire function will return false
       */
      equalTimestamp(actualElement, expectedElement)
    )
    /**
     * reject if remaining doesn't contain element
     */
    if (index === -1) flag = false
    // pop that index out
    return remaining.slice(0, index).concat(remaining.slice(index + 1))
  }, actual)

  return Boolean(remaining) && remaining.length === 0 && flag
}

export function hasTimestamp(arr: Timestamp[], query: Timestamp): boolean {
  let found = false
  arr.forEach((ts) => {
    if (equalTimestamp(ts, query)) found = true
  })
  return found
}
