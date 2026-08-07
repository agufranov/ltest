import { useQuery } from '@tanstack/react-query'
import { Link, useParams } from '@tanstack/react-router'

import { DetailSection } from '../../entities/auction/ui/detail-section.component'
import { auctionStatusLabels, auctionTypeLabels, tradingStatusLabels } from '../../entities/auction/lib/auction-view'
import { BetsList } from '../../entities/bet/ui/bets-list.component'
import { ApiError, auctionsApi } from '../../shared/api/client'
import { auctionKeys } from '../../shared/api/query-keys'
import { formatDate, formatMoney, formatNumber } from '../../shared/lib/format'

function DetailSkeleton() {
  return <div className="detail-skeleton"><span /><span /><span /><span /></div>
}

export function AuctionDetailPage() {
  const { auctionUuid } = useParams({ strict: false }) as { auctionUuid: string }
  const detailQuery = useQuery({
    queryKey: auctionKeys.detail(auctionUuid),
    queryFn: () => auctionsApi.detail(auctionUuid),
  })
  const betsQuery = useQuery({
    queryKey: auctionKeys.bets(auctionUuid),
    queryFn: () => auctionsApi.bets(auctionUuid),
    enabled: Boolean(detailQuery.data),
    retry: (count, error) => !(error instanceof ApiError && error.status === 403) && count < 1,
  })

  if (detailQuery.isLoading) return <main className="page"><DetailSkeleton /></main>
  if (detailQuery.isError || !detailQuery.data) {
    return <main className="page"><div className="state-card"><span className="state-card__icon">!</span><h1>Аукцион не найден</h1><p>Возможно, ссылка устарела или торги были удалены.</p><Link className="button button--primary" to="/" search={{ page: 1 }}>К списку</Link></div></main>
  }

  const auction = detailQuery.data
  const contactsHidden = auction.trading.hide_points_address_and_contacts

  return (
    <main className="page detail-page">
      <Link className="back-link" to="/" search={{ page: 1 }}>← Все аукционы</Link>
      <header className="detail-hero">
        <div>
          <div className="detail-hero__meta"><span className={`badge badge--${auction.status.toLowerCase()}`}>{auctionStatusLabels[auction.status]}</span><span>{auctionTypeLabels[auction.auc_type]}</span></div>
          <h1>{auction.cargo_num}</h1>
          <p>{auction.load_city.name} <b>→</b> {auction.unload_city.name}</p>
        </div>
        <div className="detail-hero__price">
          <span>Текущая цена</span>
          <strong>{auction.trading.no_view_cargo_price ? 'Скрыта' : formatMoney(auction.trading.current_price)}</strong>
          <small>{tradingStatusLabels[auction.trading.user_status]}</small>
          {auction.trading.can_set_bet && <Link className="button button--primary" to="/auctions/$auctionUuid/bid" params={{ auctionUuid }}> {auction.trading.has_bet ? 'Изменить ставку' : 'Сделать ставку'} </Link>}
        </div>
      </header>

      <div className="detail-grid">
        <div className="detail-column">
          <DetailSection title="Маршрут" aside={<span>{formatNumber(auction.distance_km)} км</span>}>
            <div className="route-points">
              {auction.points.map((point, index) => (
                <div className="route-point" key={point.id}>
                  <span className="route-point__number">{index + 1}</span>
                  <div><small>{point.kind === 'loading' ? 'Погрузка' : 'Выгрузка'} · {formatDate(point.planned_at)}</small><strong>{point.city.name}</strong><p>{point.address ?? 'Точный адрес скрыт организатором'}</p>{point.contact && <span>{point.contact.name} · {point.contact.phone}</span>}</div>
                </div>
              ))}
            </div>
          </DetailSection>

          <DetailSection title="Груз и транспорт">
            <dl className="detail-list detail-list--three"><div><dt>Груз</dt><dd>{auction.cargo.name}</dd></div><div><dt>Вес</dt><dd>{formatNumber(auction.cargo.weight_kg / 1000)} т</dd></div><div><dt>Объём</dt><dd>{formatNumber(auction.cargo.volume_m3)} м³</dd></div></dl>
            <div className="requirements">{auction.vehicle_requirements.map((item) => <span key={item}>{item}</span>)}</div>
          </DetailSection>

          <section className="detail-section">
            {auction.trading.hide_bets_history ? (
              <div className="inline-state"><span>×</span><strong>История ставок скрыта</strong><p>Организатор отключил просмотр ставок участников.</p></div>
            ) : betsQuery.isLoading ? (
              <div className="inline-loader">Загружаем ставки…</div>
            ) : betsQuery.isError ? (
              <div className="inline-state"><span>!</span><strong>Не удалось загрузить ставки</strong><button className="button button--ghost" onClick={() => betsQuery.refetch()}>Повторить</button></div>
            ) : (
              <BetsList bets={betsQuery.data?.items ?? []} participantsCount={betsQuery.data?.participants_count ?? 0} />
            )}
          </section>
        </div>

        <aside className="detail-sidebar">
          <DetailSection title="Параметры торгов">
            <dl className="detail-list"><div><dt>Доступная цена</dt><dd>{formatMoney(auction.trading.available_price)}</dd></div><div><dt>Диапазон</dt><dd>{formatMoney(auction.trading.min_price)} — {formatMoney(auction.trading.max_price)}</dd></div><div><dt>Шаг</dt><dd>{formatMoney(auction.trading.step)}</dd></div><div><dt>Завершение</dt><dd>{formatDate(auction.trading.ends_at)}</dd></div></dl>
          </DetailSection>
          <DetailSection title="Организатор">
            <dl className="detail-list"><div><dt>Компания</dt><dd>{auction.organizer.name}</dd></div><div><dt>ИНН</dt><dd>{auction.organizer.inn}</dd></div>{contactsHidden ? <div><dt>Контакты</dt><dd className="muted">Скрыты организатором</dd></div> : <><div><dt>Контакт</dt><dd>{auction.organizer.contact_name}</dd></div><div><dt>Телефон</dt><dd>{auction.organizer.phone}</dd></div><div><dt>E-mail</dt><dd>{auction.organizer.email}</dd></div></>}</dl>
          </DetailSection>
          <DetailSection title="Оплата">
            <dl className="detail-list"><div><dt>Условие</dt><dd>{auction.payment.type === 'postpayment' ? 'Постоплата' : 'Предоплата'}</dd></div><div><dt>Отсрочка</dt><dd>{auction.payment.delay_days ? `${auction.payment.delay_days} дней` : 'Нет'}</dd></div><div><dt>НДС</dt><dd>{auction.payment.with_vat ? 'Включён' : 'Без НДС'}</dd></div></dl>
          </DetailSection>
        </aside>
      </div>
    </main>
  )
}
