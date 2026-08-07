import { useQueryClient } from '@tanstack/react-query'
import { Link } from '@tanstack/react-router'

import { auctionsApi } from '../../../shared/api/client'
import type { AuctionListItem } from '../../../shared/api/contracts'
import { auctionKeys } from '../../../shared/api/query-keys'
import { formatMoney, formatNumber, formatShortDate } from '../../../shared/lib/format'
import { auctionStatusLabels, auctionTypeLabels, getPrimaryAction, tradingStatusLabels } from '../lib/auction-view'

interface AuctionCardProps {
  auction: AuctionListItem
}

export function AuctionCard({ auction }: AuctionCardProps) {
  const queryClient = useQueryClient()
  const prefetchDetail = () => queryClient.prefetchQuery({
    queryKey: auctionKeys.detail(auction.uuid),
    queryFn: () => auctionsApi.detail(auction.uuid),
  })
  const actionDisabled = !auction.trading.can_set_bet && auction.status !== 'Finished'
  const actionTo = auction.status === 'Finished'
    ? '/auctions/$auctionUuid'
    : '/auctions/$auctionUuid/bid'

  return (
    <article className="auction-card" onMouseEnter={prefetchDetail} onFocus={prefetchDetail}>
      <div className="auction-card__topline">
        <div>
          <span className={`badge badge--${auction.status.toLowerCase()}`}>{auctionStatusLabels[auction.status]}</span>
          <span className="auction-card__type">{auctionTypeLabels[auction.auc_type]}</span>
        </div>
        <span className={`trade-state trade-state--${auction.trading.user_status.toLowerCase()}`}>
          {tradingStatusLabels[auction.trading.user_status]}
        </span>
      </div>

      <Link
        to="/auctions/$auctionUuid"
        params={{ auctionUuid: auction.uuid }}
        preload="intent"
        className="auction-card__title"
      >
        {auction.cargo_num}
      </Link>

      <div className="route-line">
        <div><span>{auction.load_city.name}</span><small>{formatShortDate(auction.load_date)}</small></div>
        <span className="route-line__arrow">→</span>
        <div><span>{auction.unload_city.name}</span><small>{formatShortDate(auction.unload_date)}</small></div>
      </div>

      <div className="auction-card__facts">
        <div><small>Груз</small><strong>{auction.cargo.name}</strong></div>
        <div><small>Параметры</small><strong>{formatNumber(auction.cargo.weight_kg / 1000)} т · {formatNumber(auction.cargo.volume_m3)} м³ · {auction.cargo.body_type}</strong></div>
      </div>

      <div className="auction-card__footer">
        <div className="price-block">
          <small>Текущая цена</small>
          <strong>{auction.trading.no_view_cargo_price ? 'Скрыта' : formatMoney(auction.trading.current_price)}</strong>
          {auction.trading.price_per_km !== null && <span>{formatMoney(auction.trading.price_per_km)} / км · шаг {formatMoney(auction.trading.step)}</span>}
        </div>
        {actionDisabled ? (
          <button className="button button--primary" disabled>{getPrimaryAction(auction)}</button>
        ) : (
          <Link className="button button--primary" to={actionTo} params={{ auctionUuid: auction.uuid }}>
            {getPrimaryAction(auction)}
          </Link>
        )}
      </div>
    </article>
  )
}
