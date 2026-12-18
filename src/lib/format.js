// helpers for the demo sites

// 3450 -> "₹3,450" (Indian digit grouping)
export const formatINR = (amount) => `₹${amount.toLocaleString('en-IN')}`

// today as YYYY-MM-DD in local time (the <input type="date"> format)
export function todayISO(offsetDays = 0) {
  const d = new Date()
  d.setDate(d.getDate() + offsetDays)
  const pad = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

// Whole days between two "YYYY-MM-DD" strings
export function daysBetween(from, to) {
  const [y1, m1, d1] = from.split('-').map(Number)
  const [y2, m2, d2] = to.split('-').map(Number)
  return Math.round((Date.UTC(y2, m2 - 1, d2) - Date.UTC(y1, m1 - 1, d1)) / 86400000)
}
