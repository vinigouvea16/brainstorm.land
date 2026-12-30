const RECESS_START = new Date('2026-12-30T00:00:00-03:00')
const RECESS_END = new Date('2027-01-13T23:59:59-03:00')

export function isHolidayRecessActive(now = new Date()): boolean {
  return now >= RECESS_START && now <= RECESS_END
}
