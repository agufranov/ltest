import { z } from 'zod'

import type { TradingInfo } from '../../../shared/api/contracts'

export function createBetSchema(trading: TradingInfo) {
  return z.object({
    price: z.number({ error: 'Укажите цену' })
      .finite('Укажите корректную цену')
      .positive('Цена должна быть больше нуля')
      .refine((price) => trading.min_price === null || price >= trading.min_price, `Минимальная цена — ${trading.min_price ?? 0}`)
      .refine((price) => trading.max_price === null || price <= trading.max_price, `Максимальная цена — ${trading.max_price ?? 0}`)
      .refine(
        (price) => !trading.step || trading.min_price === null || (price - trading.min_price) % trading.step === 0,
        `Цена должна учитывать шаг ${trading.step ?? 0}`,
      ),
    with_vat: z.boolean(),
  })
}

export type BetFormValues = z.infer<ReturnType<typeof createBetSchema>>
