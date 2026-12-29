export type CalendarWeek = {
  weekNumber: number
  id: string
  label: string
  startDay: number
  endDay: number
  dateRange: string
  /** Monday–Sunday day entries that fall within this week (or full Mon-Sun for daily planning). */
  days: {
    id: string
    dayName: string
    shortName: string
    dateLabel: string
    inMonth: boolean
  }[]
}

const MONTH_NAMES = [
  'january',
  'february',
  'march',
  'april',
  'may',
  'june',
  'july',
  'august',
  'september',
  'october',
  'november',
  'december',
] as const

const MONTH_ABBR = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
] as const

const DAY_NAMES = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'] as const
const DAY_SHORT = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] as const
const DAY_IDS = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'] as const

/** Parse a milestone title (e.g. "January", "Jan", "Month 3") into a 0-indexed month (0–11), or fallback index. */
export function resolveMonthIndex(monthTitle: string, fallbackIndex = 0): number {
  const normalized = monthTitle.trim().toLowerCase()
  const exact = MONTH_NAMES.findIndex((m) => m === normalized)
  if (exact >= 0) return exact

  const prefix = MONTH_ABBR.findIndex((abbr) => normalized.startsWith(abbr.toLowerCase()))
  if (prefix >= 0) return prefix

  return ((fallbackIndex % 12) + 12) % 12
}

export function getMonthDisplayName(monthIndex: number): string {
  const name = MONTH_NAMES[((monthIndex % 12) + 12) % 12]
  return name.charAt(0).toUpperCase() + name.slice(1)
}

/**
 * Calculate 4 or 5 Monday–Sunday calendar weeks for a given year and month (0-indexed).
 * Every day of the month is covered; if a month spans 6 calendar rows, the trailing days
 * are folded into Week 5 so the Month View always displays 4 or 5 weekly branches.
 */
export function getCalendarWeeks(year: number, monthIndex: number): CalendarWeek[] {
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate()
  const abbr = MONTH_ABBR[monthIndex]

  const spans: { startDay: number; endDay: number }[] = []
  let cursor = 1

  while (cursor <= daysInMonth) {
    const d = new Date(year, monthIndex, cursor)
    // JS getDay(): 0 = Sun, 1 = Mon, ..., 6 = Sat -> convert to 0 = Mon, ..., 6 = Sun
    const monBased = (d.getDay() + 6) % 7
    const daysUntilSunday = 6 - monBased
    const endDay = Math.min(daysInMonth, cursor + daysUntilSunday)
    spans.push({ startDay: cursor, endDay })
    cursor = endDay + 1
  }

  // Keep 4 or 5 weekly branches: if a month spans 6 rows, merge the trailing 1-2 days into Week 5.
  if (spans.length > 5) {
    const last = spans.pop()!
    spans[spans.length - 1].endDay = last.endDay
  }

  return spans.map((span, idx) => {
    const weekNumber = idx + 1
    const dateRange =
      span.startDay === span.endDay
        ? `${abbr} ${span.startDay}`
        : `${abbr} ${span.startDay}–${span.endDay}`

    // Build Monday–Sunday days anchored to the Monday of this week.
    const firstDate = new Date(year, monthIndex, span.startDay)
    const firstMonOffset = (firstDate.getDay() + 6) % 7
    const mondayDate = new Date(year, monthIndex, span.startDay - firstMonOffset)

    const days = DAY_IDS.map((id, dayIdx) => {
      const current = new Date(mondayDate.getFullYear(), mondayDate.getMonth(), mondayDate.getDate() + dayIdx)
      const cMonth = current.getMonth()
      const cDay = current.getDate()
      return {
        id,
        dayName: DAY_NAMES[dayIdx],
        shortName: DAY_SHORT[dayIdx],
        dateLabel: `${MONTH_ABBR[cMonth]} ${cDay}`,
        inMonth: cMonth === monthIndex && current.getFullYear() === year,
      }
    })

    return {
      weekNumber,
      id: `w${weekNumber}`,
      label: `Week ${weekNumber}`,
      startDay: span.startDay,
      endDay: span.endDay,
      dateRange,
      days,
    }
  })
}
