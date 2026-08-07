const moneyFormatter = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  maximumFractionDigits: 0,
})

const numberFormatter = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 1 })

export const formatMoney = (value: number | null) => value === null ? 'Скрыто' : moneyFormatter.format(value)

export const formatNumber = (value: number) => numberFormatter.format(value)

export const formatDate = (value: string) => new Intl.DateTimeFormat('ru-RU', {
  day: '2-digit',
  month: 'short',
  hour: '2-digit',
  minute: '2-digit',
}).format(new Date(value))

export const formatShortDate = (value: string) => new Intl.DateTimeFormat('ru-RU', {
  day: '2-digit',
  month: 'short',
}).format(new Date(value))
