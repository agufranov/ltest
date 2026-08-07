import type { AuctionBet, AuctionDetail, AuctionListItem, City } from '../contracts'

export const cities: City[] = [
  { id: 'ekb', name: 'Екатеринбург' },
  { id: 'msk', name: 'Москва' },
  { id: 'kzn', name: 'Казань' },
  { id: 'spb', name: 'Санкт-Петербург' },
  { id: 'tmn', name: 'Тюмень' },
  { id: 'prm', name: 'Пермь' },
]

const city = (id: string) => cities.find((item) => item.id === id)!

const listItems: AuctionListItem[] = [
  {
    uuid: 'a-101', cargo_num: 'ЗК-24081', auc_type: 'Down', status: 'Active',
    load_city: city('ekb'), unload_city: city('msk'), load_date: '2026-08-12T08:00:00+05:00', unload_date: '2026-08-14T18:00:00+03:00', distance_km: 1780,
    cargo: { name: 'Металлопрокат', weight_kg: 18000, volume_m3: 42, body_type: 'Тент' },
    trading: { current_price: 148000, available_price: 146000, min_price: 118000, max_price: 170000, step: 2000, price_per_km: 83.15, can_set_bet: true, hide_bets_history: false, hide_points_address_and_contacts: false, no_view_cargo_price: false, user_status: 'Losing', has_bet: true, ends_at: '2026-08-10T16:30:00+05:00' },
  },
  {
    uuid: 'a-102', cargo_num: 'ЗК-24093', auc_type: 'Request', status: 'Active',
    load_city: city('kzn'), unload_city: city('spb'), load_date: '2026-08-13T10:00:00+03:00', unload_date: '2026-08-15T17:00:00+03:00', distance_km: 1510,
    cargo: { name: 'Бытовая химия', weight_kg: 12400, volume_m3: 78, body_type: 'Рефрижератор' },
    trading: { current_price: null, available_price: 132000, min_price: 105000, max_price: 160000, step: 1000, price_per_km: null, can_set_bet: true, hide_bets_history: true, hide_points_address_and_contacts: true, no_view_cargo_price: false, user_status: 'NotParticipating', has_bet: false, ends_at: '2026-08-11T12:00:00+05:00' },
  },
  {
    uuid: 'a-103', cargo_num: 'ЗК-24102', auc_type: 'Up', status: 'Active',
    load_city: city('tmn'), unload_city: city('prm'), load_date: '2026-08-11T07:30:00+05:00', unload_date: '2026-08-12T15:00:00+05:00', distance_km: 690,
    cargo: { name: 'Кабель на паллетах', weight_kg: 9500, volume_m3: 34, body_type: 'Бортовой' },
    trading: { current_price: 87000, available_price: 89000, min_price: 75000, max_price: 110000, step: 2000, price_per_km: 126.09, can_set_bet: true, hide_bets_history: false, hide_points_address_and_contacts: false, no_view_cargo_price: false, user_status: 'Leading', has_bet: true, ends_at: '2026-08-09T19:15:00+05:00' },
  },
  {
    uuid: 'a-104', cargo_num: 'ЗК-23977', auc_type: 'FixPrice', status: 'Finished',
    load_city: city('msk'), unload_city: city('ekb'), load_date: '2026-08-03T09:00:00+03:00', unload_date: '2026-08-05T19:00:00+05:00', distance_km: 1790,
    cargo: { name: 'Комплектующие', weight_kg: 7200, volume_m3: 58, body_type: 'Тент' },
    trading: { current_price: 155000, available_price: null, min_price: null, max_price: null, step: null, price_per_km: 86.59, can_set_bet: false, hide_bets_history: false, hide_points_address_and_contacts: false, no_view_cargo_price: false, user_status: 'Winner', has_bet: true, ends_at: '2026-08-02T13:00:00+05:00' },
  },
  {
    uuid: 'a-105', cargo_num: 'ЗК-24111', auc_type: 'Down', status: 'Draft',
    load_city: city('prm'), unload_city: city('kzn'), load_date: '2026-08-16T08:00:00+05:00', unload_date: '2026-08-17T18:00:00+03:00', distance_km: 950,
    cargo: { name: 'Бумажная продукция', weight_kg: 16200, volume_m3: 70, body_type: 'Фургон' },
    trading: { current_price: null, available_price: null, min_price: 80000, max_price: 120000, step: 1000, price_per_km: null, can_set_bet: false, hide_bets_history: true, hide_points_address_and_contacts: true, no_view_cargo_price: true, user_status: 'NotParticipating', has_bet: false, ends_at: '2026-08-14T10:00:00+05:00' },
  },
  {
    uuid: 'a-106', cargo_num: 'ЗК-23958', auc_type: 'Down', status: 'Cancelled',
    load_city: city('spb'), unload_city: city('msk'), load_date: '2026-08-05T11:00:00+03:00', unload_date: '2026-08-06T16:00:00+03:00', distance_km: 710,
    cargo: { name: 'Оборудование', weight_kg: 6800, volume_m3: 36, body_type: 'Тент' },
    trading: { current_price: 94000, available_price: null, min_price: 70000, max_price: 120000, step: 1000, price_per_km: 132.39, can_set_bet: false, hide_bets_history: false, hide_points_address_and_contacts: false, no_view_cargo_price: false, user_status: 'NotParticipating', has_bet: false, ends_at: '2026-08-04T15:00:00+05:00' },
  },
  {
    uuid: 'a-107', cargo_num: 'ЗК-24120', auc_type: 'Request', status: 'Active',
    load_city: city('ekb'), unload_city: city('tmn'), load_date: '2026-08-18T06:00:00+05:00', unload_date: '2026-08-18T18:00:00+05:00', distance_km: 330,
    cargo: { name: 'Продукты питания', weight_kg: 11200, volume_m3: 48, body_type: 'Рефрижератор' },
    trading: { current_price: 52000, available_price: 51000, min_price: 42000, max_price: 65000, step: 1000, price_per_km: 157.58, can_set_bet: true, hide_bets_history: false, hide_points_address_and_contacts: false, no_view_cargo_price: false, user_status: 'NotParticipating', has_bet: false, ends_at: '2026-08-15T11:30:00+05:00' },
  },
]

function toDetail(item: AuctionListItem): AuctionDetail {
  const contactsHidden = item.trading.hide_points_address_and_contacts
  return {
    ...item,
    organizer: {
      name: item.uuid === 'a-102' ? 'ООО «Север Трейд»' : 'АО «ПромЛогистика»',
      inn: item.uuid === 'a-102' ? '1655483120' : '6671182041',
      contact_name: contactsHidden ? null : 'Анна Воронова',
      phone: contactsHidden ? null : '+7 912 000-48-12',
      email: contactsHidden ? null : 'logistics@example.ru',
    },
    points: [
      { id: `${item.uuid}-load`, kind: 'loading', city: item.load_city, address: contactsHidden ? null : 'Промышленный проезд, 12', planned_at: item.load_date, contact: contactsHidden ? null : { name: 'Илья', phone: '+7 999 111-20-20' } },
      { id: `${item.uuid}-unload`, kind: 'unloading', city: item.unload_city, address: contactsHidden ? null : 'Складской терминал, 4', planned_at: item.unload_date, contact: contactsHidden ? null : { name: 'Марина', phone: '+7 999 420-10-10' } },
    ],
    vehicle_requirements: [item.cargo.body_type, 'Ремни 8 шт.', 'Чистый кузов'],
    payment: { type: 'postpayment', delay_days: 10, with_vat: true },
  }
}

export const initialAuctions = listItems.map(toDetail)

export const initialBets: Record<string, AuctionBet[]> = {
  'a-101': [
    { uuid: 'b-101-1', auction_uuid: 'a-101', carrier: 'ООО «ТрансЛайн»', price: 148000, with_vat: true, rank: 2, is_winner: false, is_cancelled: false, cancel_reason: null, created_at: '2026-08-08T14:42:00+05:00', is_mine: true },
    { uuid: 'b-101-2', auction_uuid: 'a-101', carrier: 'ИП Климов', price: 146000, with_vat: true, rank: 1, is_winner: false, is_cancelled: false, cancel_reason: null, created_at: '2026-08-08T15:10:00+05:00', is_mine: false },
    { uuid: 'b-101-3', auction_uuid: 'a-101', carrier: 'ООО «Вектор»', price: 152000, with_vat: false, rank: 3, is_winner: false, is_cancelled: true, cancel_reason: 'Не подтверждена машина', created_at: '2026-08-08T13:55:00+05:00', is_mine: false },
  ],
  'a-103': [
    { uuid: 'b-103-1', auction_uuid: 'a-103', carrier: 'ООО «ТрансЛайн»', price: 87000, with_vat: true, rank: 1, is_winner: false, is_cancelled: false, cancel_reason: null, created_at: '2026-08-08T17:20:00+05:00', is_mine: true },
  ],
  'a-104': [
    { uuid: 'b-104-1', auction_uuid: 'a-104', carrier: 'ООО «ТрансЛайн»', price: 155000, with_vat: true, rank: 1, is_winner: true, is_cancelled: false, cancel_reason: null, created_at: '2026-08-02T12:48:00+05:00', is_mine: true },
  ],
}
