import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from '@tanstack/react-router'
import { useForm } from 'react-hook-form'

import { ApiError, auctionsApi } from '../../../shared/api/client'
import type { AuctionDetail } from '../../../shared/api/contracts'
import { auctionKeys } from '../../../shared/api/query-keys'
import { formatMoney } from '../../../shared/lib/format'
import { useToastStore } from '../../../shared/ui/toast/toast.store'
import { type BetFormValues, createBetSchema } from '../model/bet-schema'

interface PlaceBetFormProps {
  auction: AuctionDetail
}

export function PlaceBetForm({ auction }: PlaceBetFormProps) {
  const queryClient = useQueryClient()
  const navigate = useNavigate()
  const showToast = useToastStore((state) => state.show)
  const schema = createBetSchema(auction.trading)
  const form = useForm<BetFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      price: auction.trading.available_price ?? auction.trading.current_price ?? undefined,
      with_vat: auction.payment.with_vat,
    },
    mode: 'onBlur',
  })
  const mutation = useMutation({
    mutationFn: (values: BetFormValues) => auctionsApi.setBet(auction.uuid, values),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: auctionKeys.lists() }),
        queryClient.invalidateQueries({ queryKey: auctionKeys.detail(auction.uuid) }),
        queryClient.invalidateQueries({ queryKey: auctionKeys.bets(auction.uuid) }),
      ])
      showToast(auction.trading.has_bet ? 'Ставка изменена' : 'Ставка принята', 'success')
      await navigate({ to: '/auctions/$auctionUuid', params: { auctionUuid: auction.uuid } })
    },
    onError: (error) => {
      if (error instanceof ApiError && error.status === 422) {
        const message = error.payload?.errors.price?.[0] ?? error.message
        form.setError('price', { type: 'server', message })
        showToast('Проверьте значение ставки', 'error')
        return
      }
      showToast(error instanceof Error ? error.message : 'Не удалось сохранить ставку', 'error')
    },
  })

  if (!auction.trading.can_set_bet) {
    return <div className="inline-state bet-closed"><span>×</span><strong>Приём ставок закрыт</strong><p>Организатор не разрешает устанавливать ставку для этого аукциона.</p></div>
  }

  return (
    <form className="bet-form" onSubmit={form.handleSubmit((values) => mutation.mutate(values))} noValidate>
      <div className="bet-hint">
        <span>Доступная ставка</span>
        <strong>{formatMoney(auction.trading.available_price)}</strong>
        <p>Диапазон: {formatMoney(auction.trading.min_price)} — {formatMoney(auction.trading.max_price)}. Шаг: {formatMoney(auction.trading.step)}.</p>
      </div>
      <label className="field field--large">
        <span>Ваша цена, ₽</span>
        <input
          type="number"
          inputMode="decimal"
          min={auction.trading.min_price ?? 1}
          max={auction.trading.max_price ?? undefined}
          step={auction.trading.step ?? 1}
          aria-invalid={Boolean(form.formState.errors.price)}
          {...form.register('price', { valueAsNumber: true })}
        />
        {form.formState.errors.price && <small className="field-error">{form.formState.errors.price.message}</small>}
      </label>
      <label className="checkbox-card">
        <input type="checkbox" {...form.register('with_vat')} />
        <span><strong>Цена включает НДС</strong><small>Отметьте, если работаете с НДС</small></span>
      </label>
      <button className="button button--primary button--wide" type="submit" disabled={mutation.isPending}>
        {mutation.isPending ? 'Сохраняем…' : auction.trading.has_bet ? 'Изменить ставку' : 'Подтвердить ставку'}
      </button>
      <p className="form-note">Нажимая кнопку, вы подтверждаете готовность выполнить перевозку на указанных условиях.</p>
    </form>
  )
}
