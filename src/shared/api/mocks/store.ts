import type { AuctionBet, AuctionDetail, AuctionListRequest, SetBetRequest } from '../contracts'
import { initialAuctions, initialBets } from './data'

let auctions = structuredClone(initialAuctions)
let bets = structuredClone(initialBets)

export const mockStore = {
  list(filters: AuctionListRequest) {
    const filtered = auctions.filter((auction) => {
      const statuses = filters.statuses?.length ? filters.statuses : filters.status ? [filters.status] : []
      const price = auction.trading.current_price
      return (!filters.cargo_num || auction.cargo_num.toLowerCase().includes(filters.cargo_num.toLowerCase()))
        && (!statuses.length || statuses.includes(auction.status))
        && (!filters.auc_type || auction.auc_type === filters.auc_type)
        && (!filters.load_city || auction.load_city.id === filters.load_city)
        && (!filters.unload_city || auction.unload_city.id === filters.unload_city)
        && (!filters.load_date_from || auction.load_date.slice(0, 10) >= filters.load_date_from)
        && (!filters.load_date_to || auction.load_date.slice(0, 10) <= filters.load_date_to)
        && (filters.is_available === undefined || auction.trading.can_set_bet === filters.is_available)
        && (filters.is_bidder === undefined || auction.trading.has_bet === filters.is_bidder)
        && (filters.price_from === undefined || (price !== null && price >= filters.price_from))
        && (filters.price_to === undefined || (price !== null && price <= filters.price_to))
    })
    const start = (filters.page - 1) * filters.per_page
    return { items: filtered.slice(start, start + filters.per_page), page: filters.page, per_page: filters.per_page, total: filtered.length }
  },
  detail(uuid: string) {
    return auctions.find((auction) => auction.uuid === uuid)
  },
  bets(uuid: string) {
    return bets[uuid] ?? []
  },
  setBet(uuid: string, payload: SetBetRequest): AuctionDetail | undefined {
    const auction = auctions.find((item) => item.uuid === uuid)
    if (!auction) return undefined

    const existing = (bets[uuid] ?? []).find((bet) => bet.is_mine && !bet.is_cancelled)
    if (existing) {
      existing.price = payload.price
      existing.with_vat = payload.with_vat
      existing.created_at = new Date().toISOString()
    } else {
      const bet: AuctionBet = {
        uuid: `b-${uuid}-${Date.now()}`,
        auction_uuid: uuid,
        carrier: 'ООО «ТрансЛайн»',
        price: payload.price,
        with_vat: payload.with_vat,
        rank: 1,
        is_winner: false,
        is_cancelled: false,
        cancel_reason: null,
        created_at: new Date().toISOString(),
        is_mine: true,
      }
      bets[uuid] = [bet, ...(bets[uuid] ?? [])]
    }

    const activeBets = bets[uuid].filter((bet) => !bet.is_cancelled)
    const sorted = [...activeBets].sort((a, b) => auction.auc_type === 'Up' ? b.price - a.price : a.price - b.price)
    activeBets.forEach((bet) => { bet.rank = sorted.indexOf(bet) + 1 })
    const myBet = activeBets.find((bet) => bet.is_mine)!
    auction.trading.current_price = payload.price
    auction.trading.available_price = auction.auc_type === 'Up'
      ? payload.price + (auction.trading.step ?? 0)
      : payload.price - (auction.trading.step ?? 0)
    auction.trading.has_bet = true
    auction.trading.user_status = myBet.rank === 1 ? 'Leading' : 'Losing'
    return auction
  },
  reset() {
    auctions = structuredClone(initialAuctions)
    bets = structuredClone(initialBets)
  },
}
