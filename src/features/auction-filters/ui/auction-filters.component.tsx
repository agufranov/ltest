import { useQuery } from '@tanstack/react-query'
import { type FormEvent, useEffect, useState } from 'react'

import { auctionsApi } from '../../../shared/api/client'
import { auctionStatuses, auctionTypes } from '../../../shared/api/contracts'
import { auctionKeys } from '../../../shared/api/query-keys'
import { auctionStatusLabels, auctionTypeLabels } from '../../../entities/auction/lib/auction-view'
import type { AuctionSearch } from '../model/search'
import { emptyAuctionSearch } from '../model/search'
import { useFilterUiStore } from '../model/filter-ui.store'

interface AuctionFiltersProps {
  search: AuctionSearch
  onChange: (next: AuctionSearch) => void
}

const booleanOptions = [
  { value: '', label: 'Не важно' },
  { value: 'true', label: 'Да' },
  { value: 'false', label: 'Нет' },
]

export function AuctionFilters({ search, onChange }: AuctionFiltersProps) {
  const [draft, setDraft] = useState(search)
  const { isOpen, close } = useFilterUiStore()
  const citiesQuery = useQuery({ queryKey: auctionKeys.cities, queryFn: auctionsApi.cities })

  useEffect(() => setDraft(search), [search])

  const update = (key: keyof AuctionSearch, value: unknown) => {
    const normalized = value === '' || (Array.isArray(value) && value.length === 0)
      ? undefined
      : value
    setDraft((current) => ({ ...current, [key]: normalized }))
  }

  const submit = (event: FormEvent) => {
    event.preventDefault()
    onChange({ ...draft, page: 1 })
    close()
  }

  const reset = () => {
    setDraft(emptyAuctionSearch)
    onChange(emptyAuctionSearch)
    close()
  }

  return (
    <>
      {isOpen && <button className="filter-backdrop" aria-label="Закрыть фильтры" onClick={close} />}
      <aside className={`filters ${isOpen ? 'filters--open' : ''}`} aria-label="Фильтры аукционов">
        <div className="filters__heading">
          <div><span className="eyebrow">Поиск</span><h2>Фильтры</h2></div>
          <button className="icon-button filters__close" onClick={close} aria-label="Закрыть">×</button>
        </div>
        <form onSubmit={submit}>
          <label className="field">
            <span>Номер заявки</span>
            <input value={draft.cargo_num ?? ''} onChange={(event) => update('cargo_num', event.target.value)} placeholder="Например, ЗК-24081" />
          </label>
          <div className="field-row">
            <label className="field">
              <span>Статус</span>
              <select value={draft.status ?? ''} onChange={(event) => update('status', event.target.value)}>
                <option value="">Все</option>
                {auctionStatuses.map((status) => <option key={status} value={status}>{auctionStatusLabels[status]}</option>)}
              </select>
            </label>
            <label className="field">
              <span>Тип торгов</span>
              <select value={draft.auc_type ?? ''} onChange={(event) => update('auc_type', event.target.value)}>
                <option value="">Все</option>
                {auctionTypes.map((type) => <option key={type} value={type}>{auctionTypeLabels[type]}</option>)}
              </select>
            </label>
          </div>
          <fieldset className="field status-options">
            <legend>Статусы для выборки</legend>
            {auctionStatuses.map((status) => (
              <label key={status}>
                <input
                  type="checkbox"
                  checked={draft.statuses?.includes(status) ?? false}
                  onChange={(event) => update('statuses', event.target.checked
                    ? [...(draft.statuses ?? []), status]
                    : draft.statuses?.filter((item) => item !== status))}
                />
                {auctionStatusLabels[status]}
              </label>
            ))}
          </fieldset>
          <div className="field-row">
            <label className="field"><span>Откуда</span><select value={draft.load_city ?? ''} onChange={(event) => update('load_city', event.target.value)}><option value="">Любой город</option>{citiesQuery.data?.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label>
            <label className="field"><span>Куда</span><select value={draft.unload_city ?? ''} onChange={(event) => update('unload_city', event.target.value)}><option value="">Любой город</option>{citiesQuery.data?.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label>
          </div>
          <div className="field-row">
            <label className="field"><span>Погрузка от</span><input type="date" value={draft.load_date_from ?? ''} onChange={(event) => update('load_date_from', event.target.value)} /></label>
            <label className="field"><span>Погрузка до</span><input type="date" value={draft.load_date_to ?? ''} onChange={(event) => update('load_date_to', event.target.value)} /></label>
          </div>
          <div className="field-row">
            <label className="field"><span>Цена от</span><input type="number" min="0" value={draft.price_from ?? ''} onChange={(event) => update('price_from', event.target.value ? Number(event.target.value) : undefined)} /></label>
            <label className="field"><span>Цена до</span><input type="number" min="0" value={draft.price_to ?? ''} onChange={(event) => update('price_to', event.target.value ? Number(event.target.value) : undefined)} /></label>
          </div>
          <div className="field-row">
            <label className="field"><span>Можно поставить</span><select value={draft.is_available === undefined ? '' : String(draft.is_available)} onChange={(event) => update('is_available', event.target.value === '' ? undefined : event.target.value === 'true')}>{booleanOptions.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}</select></label>
            <label className="field"><span>Я участвую</span><select value={draft.is_bidder === undefined ? '' : String(draft.is_bidder)} onChange={(event) => update('is_bidder', event.target.value === '' ? undefined : event.target.value === 'true')}>{booleanOptions.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}</select></label>
          </div>
          <div className="filters__actions">
            <button className="button button--primary" type="submit">Показать</button>
            <button className="button button--ghost" type="button" onClick={reset}>Сбросить</button>
          </div>
        </form>
      </aside>
    </>
  )
}
