import { delay, http, HttpResponse } from 'msw'

import type { AuctionListRequest, SetBetRequest } from '../contracts'
import { cities } from './data'
import { mockStore } from './store'

export const handlers = [
  http.get('/api/dictionaries/cities', async () => {
    await delay(180)
    return HttpResponse.json(cities)
  }),
  http.post('/api/auctions/list', async ({ request }) => {
    await delay(450)
    const filters = await request.json() as AuctionListRequest
    return HttpResponse.json(mockStore.list(filters))
  }),
  http.get('/api/auctions/:auctionUuid', async ({ params }) => {
    await delay(320)
    const auction = mockStore.detail(String(params.auctionUuid))
    return auction
      ? HttpResponse.json(auction)
      : HttpResponse.json({ message: 'Аукцион не найден', errors: {} }, { status: 404 })
  }),
  http.get('/api/auctions/:auctionUuid/bets', async ({ params }) => {
    await delay(300)
    const auctionUuid = String(params.auctionUuid)
    const auction = mockStore.detail(auctionUuid)
    if (!auction) return HttpResponse.json({ message: 'Аукцион не найден', errors: {} }, { status: 404 })
    if (auction.trading.hide_bets_history) {
      return HttpResponse.json({ message: 'История ставок скрыта организатором', errors: {} }, { status: 403 })
    }
    const items = mockStore.bets(auctionUuid)
    return HttpResponse.json({ items, participants_count: new Set(items.filter((item) => !item.is_cancelled).map((item) => item.carrier)).size })
  }),
  http.post('/api/auctions/:auctionUuid/bets', async ({ params, request }) => {
    await delay(550)
    const auctionUuid = String(params.auctionUuid)
    const auction = mockStore.detail(auctionUuid)
    const payload = await request.json() as SetBetRequest
    if (!auction) return HttpResponse.json({ message: 'Аукцион не найден', errors: {} }, { status: 404 })
    if (!auction.trading.can_set_bet) return HttpResponse.json({ message: 'Приём ставок закрыт', errors: {} }, { status: 403 })

    const errors: string[] = []
    if (!Number.isFinite(payload.price) || payload.price <= 0) errors.push('Цена должна быть больше нуля')
    if (auction.trading.min_price !== null && payload.price < auction.trading.min_price) errors.push(`Минимальная цена — ${auction.trading.min_price}`)
    if (auction.trading.max_price !== null && payload.price > auction.trading.max_price) errors.push(`Максимальная цена — ${auction.trading.max_price}`)
    if (auction.trading.step && auction.trading.min_price !== null && (payload.price - auction.trading.min_price) % auction.trading.step !== 0) errors.push(`Цена должна учитывать шаг ${auction.trading.step}`)
    if (errors.length) return HttpResponse.json({ message: 'Проверьте значение ставки', errors: { price: errors } }, { status: 422 })

    return HttpResponse.json(mockStore.setBet(auctionUuid, payload)!)
  }),
]
