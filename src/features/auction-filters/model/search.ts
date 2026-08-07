import { z } from 'zod'

import { auctionStatuses, auctionTypes, type AuctionListRequest } from '../../../shared/api/contracts'

const optionalNumber = z.preprocess(
  (value) => value === '' || value === undefined || value === null ? undefined : Number(value),
  z.number().nonnegative().optional().catch(undefined),
)

const optionalBoolean = z.preprocess((value) => {
  if (value === 'true' || value === true) return true
  if (value === 'false' || value === false) return false
  return undefined
}, z.boolean().optional().catch(undefined))

const optionalDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional().catch(undefined)

export const auctionSearchSchema = z.object({
  page: z.coerce.number().int().min(1).catch(1).default(1),
  cargo_num: z.string().trim().max(40).optional().catch(undefined),
  status: z.enum(auctionStatuses).optional().catch(undefined),
  statuses: z.preprocess(
    (value) => typeof value === 'string' ? [value] : value,
    z.array(z.enum(auctionStatuses)).optional().catch(undefined),
  ),
  auc_type: z.enum(auctionTypes).optional().catch(undefined),
  load_city: z.string().optional().catch(undefined),
  unload_city: z.string().optional().catch(undefined),
  load_date_from: optionalDate,
  load_date_to: optionalDate,
  is_available: optionalBoolean,
  is_bidder: optionalBoolean,
  price_from: optionalNumber,
  price_to: optionalNumber,
})

export type AuctionSearch = z.infer<typeof auctionSearchSchema>

export const emptyAuctionSearch: AuctionSearch = { page: 1 }

export function buildAuctionListRequest(search: AuctionSearch): AuctionListRequest {
  const clean = Object.fromEntries(
    Object.entries(search).filter(([, value]) => value !== '' && value !== undefined),
  ) as Omit<AuctionListRequest, 'per_page'>
  return { ...clean, page: search.page, per_page: 4 }
}
