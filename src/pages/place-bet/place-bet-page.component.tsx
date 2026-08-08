import { useQuery } from '@tanstack/react-query'
import { Link, useParams } from '@tanstack/react-router'

import { auctionTypeLabels } from '../../entities/auction/lib/auction-view'
import { PlaceBetForm } from '../../features/place-bet/ui/place-bet-form.component'
import { auctionsApi } from '../../shared/api/client'
import { auctionKeys } from '../../shared/api/query-keys'
import { formatDate, formatNumber } from '../../shared/lib/format'

export function PlaceBetPage() {
  const { auctionUuid } = useParams({ strict: false }) as { auctionUuid: string }
  const detailQuery = useQuery({
    queryKey: auctionKeys.detail(auctionUuid),
    queryFn: () => auctionsApi.detail(auctionUuid),
  })

  if (detailQuery.isLoading) return <main className="page"><div className="detail-skeleton"><span /><span /></div></main>
  if (detailQuery.isError || !detailQuery.data) return <main className="page"><div className="state-card"><h1>Аукцион не найден</h1><Link className="button button--primary" to="/" search={{ page: 1 }}>К списку</Link></div></main>

  const auction = detailQuery.data
  return (
    <main className="page bet-page">
      <Link className="back-link" to="/auctions/$auctionUuid" params={{ auctionUuid }}>← Карточка аукциона</Link>
      <div className="bet-layout">
        <section className="bet-panel">
          <p className="eyebrow">{auction.trading.has_bet ? 'Повторное предложение' : 'Новое предложение'}</p>
          <h1>{auction.trading.has_bet ? 'Изменить ставку' : 'Сделать ставку'}</h1>
          <p className="bet-panel__lead">Введите стоимость перевозки. Мы проверим диапазон и шаг до отправки.</p>
          <PlaceBetForm auction={auction} />
        </section>
        <aside className="bet-summary">
          <span className="badge">{auctionTypeLabels[auction.auc_type]}</span>
          <h2>{auction.cargo_num}</h2>
          <div className="summary-route"><strong>{auction.load_city.name}</strong><span>↓</span><strong>{auction.unload_city.name}</strong></div>
          <dl className="detail-list"><div><dt>Погрузка</dt><dd>{formatDate(auction.load_date)}</dd></div><div><dt>Расстояние</dt><dd>{formatNumber(auction.distance_km)} км</dd></div><div><dt>Груз</dt><dd>{auction.cargo.name}, {formatNumber(auction.cargo.weight_kg / 1000)} т</dd></div><div><dt>Кузов</dt><dd>{auction.cargo.body_type}</dd></div></dl>
        </aside>
      </div>
    </main>
  )
}
