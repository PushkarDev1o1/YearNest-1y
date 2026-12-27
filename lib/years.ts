export type YearPhase = 'past' | 'present' | 'future'
export type YearFilterValue = 'all' | YearPhase

export type ForestYear = {
  year: number
  phase: YearPhase
  caption: string
  /** Horizontal centre of the tree, as a % of the forest scene width */
  x: number
  /** Top of the year pill, as a % of the forest scene height */
  pillTop: number
  /** Goal tree opened when this year's tree is selected */
  goalId: string
  /** Clickable crown area of the tree, as % of the forest scene */
  hotspot: { left: number; top: number; width: number; height: number }
}

export const FOREST_YEARS: ForestYear[] = [
  {
    year: 2026,
    phase: 'past',
    caption: '12 Nests • Completed',
    x: 22.12,
    pillTop: 78.5,
    goalId: 'lisbon-half-marathon',
    hotspot: { left: 13.5, top: 15, width: 17.5, height: 60 },
  },
  {
    year: 2027,
    phase: 'present',
    caption: 'Active Year • 18 Nests',
    x: 49.94,
    pillTop: 80.3,
    goalId: 'pottery-studio',
    hotspot: { left: 39, top: 8, width: 22, height: 70 },
  },
  {
    year: 2028,
    phase: 'future',
    caption: 'Upcoming • 4 Seeds',
    x: 77.86,
    pillTop: 78.5,
    goalId: 'conversational-portuguese',
    hotspot: { left: 69.5, top: 14, width: 16, height: 62 },
  },
]

export const YEAR_FILTERS: { value: YearFilterValue; label: string }[] = [
  { value: 'all', label: 'All Years' },
  { value: 'past', label: 'Past' },
  { value: 'present', label: 'Present' },
  { value: 'future', label: 'Future' },
]

export const NAV_ITEMS = ['Forest View', 'Seasons', 'Nests', 'Archive'] as const
