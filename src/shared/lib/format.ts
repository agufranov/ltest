const moneyFormatter = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  maximumFractionDigits: 0,
})

const numberFormatter = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 1 })

export const formatMoney = (value: number | null) => value === null ? 'Скрыто' : moneyFormatter.format(value)

export const formatNumber = (value: number) => numberFormatter.format(value)

function preserveSourceTimezone(value: string) {
  const parts = value.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/)
  if (!parts) return new Date(value)
  const [, year, month, day, hours, minutes] = parts
  return new Date(Date.UTC(Number(year), Number(month) - 1, Number(day), Number(hours), Number(minutes)))
}

export const formatDate = (value: string) => new Intl.DateTimeFormat('ru-RU', {
  day: '2-digit',
  month: 'short',
  hour: '2-digit',
  minute: '2-digit',
  timeZone: 'UTC',
}).format(preserveSourceTimezone(value))

export const formatShortDate = (value: string) => new Intl.DateTimeFormat('ru-RU', {
  day: '2-digit',
  month: 'short',
  timeZone: 'UTC',
}).format(preserveSourceTimezone(value))
