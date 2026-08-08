import { describe, expect, it } from 'vitest'

import { formatDate, formatShortDate } from './format'

describe('date formatting', () => {
  it('keeps the local time supplied by the API', () => {
    expect(formatDate('2026-08-14T18:00:00+03:00')).toContain('18:00')
  })

  it('does not shift a short date at the timezone boundary', () => {
    expect(formatShortDate('2026-08-12T00:30:00+05:00')).toContain('12')
  })
})
