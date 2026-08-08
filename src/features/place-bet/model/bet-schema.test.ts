import { describe, expect, it } from 'vitest'

import type { TradingInfo } from '../../../shared/api/contracts'
import { createBetSchema } from './bet-schema'

const trading: TradingInfo = {
  current_price: 148000,
  available_price: 146000,
  min_price: 118000,
  max_price: 170000,
  step: 2000,
  price_per_km: 83,
  can_set_bet: true,
  hide_bets_history: false,
  hide_points_address_and_contacts: false,
  no_view_cargo_price: false,
  user_status: 'Losing',
  has_bet: true,
  ends_at: '2026-08-10T16:30:00+05:00',
}

describe('bet validation', () => {
  it('accepts a price inside the range aligned to the step', () => {
    expect(createBetSchema(trading).safeParse({ price: 146000, with_vat: true }).success).toBe(true)
  })

  it.each([
    [0, 'больше нуля'],
    [116000, 'Минимальная'],
    [172000, 'Максимальная'],
    [145000, 'шаг'],
  ])('rejects price %s', (price, message) => {
    const result = createBetSchema(trading).safeParse({ price, with_vat: true })
    expect(result.success).toBe(false)
    if (!result.success) expect(result.error.issues.map((issue) => issue.message).join(' ')).toContain(message)
  })
})
