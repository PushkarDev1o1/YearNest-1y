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
}

export const FOREST_YEARS: ForestYear[] = [
  { year: 2026, phase: 'past', caption: '12 Nests • Completed', x: 22.12, pillTop: 78.5 },
  { year: 2027, phase: 'present', caption: 'Active Year • 18 Nests', x: 49.94, pillTop: 80.3 },
  { year: 2028, phase: 'future', caption: 'Upcoming • 4 Seeds', x: 77.86, pillTop: 78.5 },
]

export const YEAR_FILTERS: { value: YearFilterValue; label: string }[] = [
  { value: 'all', label: 'All Years' },
  { value: 'past', label: 'Past' },
  { value: 'present', label: 'Present' },
  { value: 'future', label: 'Future' },
]

export const NAV_ITEMS = ['Forest View', 'Seasons', 'Nests', 'Archive'] as const
