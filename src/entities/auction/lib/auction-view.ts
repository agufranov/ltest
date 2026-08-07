import type { AuctionListItem, AuctionStatus, AuctionType, TradingStatus } from '../../../shared/api/contracts'

export const auctionTypeLabels: Record<AuctionType, string> = {
  Request: 'Запрос ставки',
  Up: 'На повышение',
  Down: 'На понижение',
  FixPrice: 'Фиксированная цена',
}

export const auctionStatusLabels: Record<AuctionStatus, string> = {
  Active: 'Идут торги',
  Finished: 'Завершён',
  Draft: 'Скоро начнётся',
  Cancelled: 'Отменён',
}

export const tradingStatusLabels: Record<TradingStatus, string> = {
  Leading: 'Ваша ставка лидирует',
  Losing: 'Ставка перебита',
  Winner: 'Вы победили',
  NotParticipating: 'Вы не участвуете',
}

export function getPrimaryAction(auction: AuctionListItem) {
  if (auction.status === 'Finished' || auction.trading.user_status === 'Winner') return 'Смотреть ставки'
  if (!auction.trading.can_set_bet) return 'Ставки недоступны'
  return auction.trading.has_bet ? 'Изменить ставку' : 'Сделать ставку'
}
