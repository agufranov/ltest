import { describe, expect, it } from 'vitest'

import { initialAuctions } from '../../../shared/api/mocks/data'
import { getPrimaryAction } from './auction-view'

describe('auction primary action', () => {
  it('offers to change an existing bet', () => {
    expect(getPrimaryAction(initialAuctions[0])).toBe('Изменить ставку')
  })

  it('opens bets for a completed auction', () => {
    expect(getPrimaryAction(initialAuctions[3])).toBe('Смотреть ставки')
  })

  it('disables bidding when the server prohibits it', () => {
    expect(getPrimaryAction(initialAuctions[4])).toBe('Ставки недоступны')
  })
})
