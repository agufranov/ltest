import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { useNavigate, useSearch } from '@tanstack/react-router'

import { AuctionCard } from '../../entities/auction/ui/auction-card.component'
import { useFilterUiStore } from '../../features/auction-filters/model/filter-ui.store'
import { buildAuctionListRequest, type AuctionSearch } from '../../features/auction-filters/model/search'
import { AuctionFilters } from '../../features/auction-filters/ui/auction-filters.component'
import { auctionsApi } from '../../shared/api/client'
import { auctionKeys } from '../../shared/api/query-keys'

function AuctionCardSkeleton() {
  return <div className="auction-card skeleton-card" aria-label="Загрузка аукциона"><span /><span /><span /><span /></div>
}

export function AuctionsPage() {
  const search = useSearch({ from: '/' })
  const navigate = useNavigate({ from: '/' })
  const openFilters = useFilterUiStore((state) => state.open)
  const request = buildAuctionListRequest(search)
  const auctionsQuery = useQuery({
    queryKey: auctionKeys.list(request),
    queryFn: () => auctionsApi.list(request),
    placeholderData: keepPreviousData,
  })
  const pages = Math.max(1, Math.ceil((auctionsQuery.data?.total ?? 0) / request.per_page))
  const setSearch = (next: AuctionSearch) => navigate({ search: next, replace: true })

  return (
    <main className="page auctions-layout">
      <AuctionFilters search={search} onChange={setSearch} />
      <section className="auction-results">
        <header className="page-heading">
          <div><p className="eyebrow">Рабочее пространство</p><h1>Грузовые аукционы</h1><p>Подберите рейс и управляйте ставками в одном месте.</p></div>
          <button className="button button--secondary mobile-filter-button" onClick={openFilters}>Фильтры</button>
        </header>

        <div className="results-meta">
          <span>{auctionsQuery.data ? `Найдено: ${auctionsQuery.data.total}` : 'Ищем аукционы…'}</span>
          {auctionsQuery.isFetching && !auctionsQuery.isLoading && <span className="quiet-loader">Обновляем</span>}
        </div>

        <div className="auction-list" aria-live="polite">
          {auctionsQuery.isLoading && Array.from({ length: 3 }, (_, index) => <AuctionCardSkeleton key={index} />)}
          {auctionsQuery.isError && (
            <div className="state-card"><span className="state-card__icon">!</span><h2>Не удалось загрузить аукционы</h2><p>Проверьте соединение и попробуйте ещё раз.</p><button className="button button--primary" onClick={() => auctionsQuery.refetch()}>Повторить</button></div>
          )}
          {auctionsQuery.data?.items.length === 0 && (
            <div className="state-card"><span className="state-card__icon">0</span><h2>Ничего не нашлось</h2><p>Попробуйте убрать часть фильтров или изменить диапазон дат.</p><button className="button button--ghost" onClick={() => setSearch({ page: 1 })}>Сбросить фильтры</button></div>
          )}
          {auctionsQuery.data?.items.map((auction) => <AuctionCard key={auction.uuid} auction={auction} />)}
        </div>

        {pages > 1 && (
          <nav className="pagination" aria-label="Страницы списка">
            <button disabled={search.page <= 1} onClick={() => setSearch({ ...search, page: search.page - 1 })}>←</button>
            {Array.from({ length: pages }, (_, index) => index + 1).map((page) => <button className={page === search.page ? 'is-active' : ''} key={page} onClick={() => setSearch({ ...search, page })}>{page}</button>)}
            <button disabled={search.page >= pages} onClick={() => setSearch({ ...search, page: search.page + 1 })}>→</button>
          </nav>
        )}
      </section>
    </main>
  )
}
