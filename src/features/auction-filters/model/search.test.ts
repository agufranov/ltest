import { describe, expect, it } from 'vitest'

import { auctionSearchSchema, buildAuctionListRequest } from './search'

describe('auction search params', () => {
  it('uses safe fallbacks for invalid values', () => {
    expect(auctionSearchSchema.parse({
      page: '-4',
      auc_type: 'Unknown',
      price_from: 'not-a-number',
      is_available: 'sometimes',
    })).toEqual({ page: 1 })
  })

  it('parses values passed by the router', () => {
    expect(auctionSearchSchema.parse({
      page: '2',
      statuses: 'Active',
      price_from: '100000',
      is_available: 'false',
    })).toEqual({
      page: 2,
      statuses: ['Active'],
      price_from: 100000,
      is_available: false,
    })
  })

  it('builds a request without empty filter fields', () => {
    expect(buildAuctionListRequest({ page: 3, cargo_num: '', load_city: 'ekb' })).toEqual({
      page: 3,
      per_page: 4,
      load_city: 'ekb',
    })
  })
})
