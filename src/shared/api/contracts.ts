export const auctionTypes = ['Request', 'Up', 'Down', 'FixPrice'] as const
export const auctionStatuses = ['Active', 'Finished', 'Draft', 'Cancelled'] as const
export const tradingStatuses = ['Leading', 'Losing', 'Winner', 'NotParticipating'] as const

export type AuctionType = (typeof auctionTypes)[number]
export type AuctionStatus = (typeof auctionStatuses)[number]
export type TradingStatus = (typeof tradingStatuses)[number]

export interface City {
  id: string
  name: string
}

export interface CargoInfo {
  name: string
  weight_kg: number
  volume_m3: number
  body_type: string
}

export interface TradingInfo {
  current_price: number | null
  available_price: number | null
  min_price: number | null
  max_price: number | null
  step: number | null
  price_per_km: number | null
  can_set_bet: boolean
  hide_bets_history: boolean
  hide_points_address_and_contacts: boolean
  no_view_cargo_price: boolean
  user_status: TradingStatus
  has_bet: boolean
  ends_at: string
}

export interface AuctionListItem {
  uuid: string
  cargo_num: string
  auc_type: AuctionType
  status: AuctionStatus
  load_city: City
  unload_city: City
  load_date: string
  unload_date: string
  distance_km: number
  cargo: CargoInfo
  trading: TradingInfo
}

export interface RoutePoint {
  id: string
  kind: 'loading' | 'unloading'
  city: City
  address: string | null
  planned_at: string
  contact: { name: string; phone: string } | null
}

export interface AuctionDetail extends AuctionListItem {
  organizer: {
    name: string
    inn: string
    contact_name: string | null
    phone: string | null
    email: string | null
  }
  points: RoutePoint[]
  vehicle_requirements: string[]
  payment: {
    type: 'prepayment' | 'postpayment'
    delay_days: number | null
    with_vat: boolean
  }
}

export interface AuctionBet {
  uuid: string
  auction_uuid: string
  carrier: string
  price: number
  with_vat: boolean
  rank: number
  is_winner: boolean
  is_cancelled: boolean
  cancel_reason: string | null
  created_at: string
  is_mine: boolean
}

export interface AuctionListRequest {
  page: number
  per_page: number
  cargo_num?: string
  status?: AuctionStatus
  statuses?: AuctionStatus[]
  auc_type?: AuctionType
  load_city?: string
  unload_city?: string
  load_date_from?: string
  load_date_to?: string
  is_available?: boolean
  is_bidder?: boolean
  price_from?: number
  price_to?: number
}

export interface AuctionListResponse {
  items: AuctionListItem[]
  page: number
  per_page: number
  total: number
}

export interface BetsResponse {
  items: AuctionBet[]
  participants_count: number
}

export interface SetBetRequest {
  price: number
  with_vat: boolean
}

export interface ValidationErrorResponse {
  message: string
  errors: Record<string, string[]>
}
