import { afterEach, describe, expect, it } from 'vitest'

import { mockStore } from './store'

describe('MSW state', () => {
  afterEach(() => mockStore.reset())

  it('updates detail, list and bets after a bid', () => {
    const updated = mockStore.setBet('a-101', { price: 144000, with_vat: true })

    expect(updated?.trading.current_price).toBe(144000)
    expect(updated?.trading.user_status).toBe('Leading')
    expect(mockStore.bets('a-101').find((bet) => bet.is_mine)?.price).toBe(144000)
    expect(mockStore.list({ page: 1, per_page: 10, price_to: 145000 }).items.map((item) => item.uuid)).toContain('a-101')
  })
})
