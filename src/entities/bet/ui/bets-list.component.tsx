import type { AuctionBet } from '../../../shared/api/contracts'
import { formatDate, formatMoney } from '../../../shared/lib/format'

interface BetsListProps {
  bets: AuctionBet[]
  participantsCount: number
}

export function BetsList({ bets, participantsCount }: BetsListProps) {
  if (!bets.length) {
    return <div className="inline-state"><span>—</span><strong>Ставок пока нет</strong><p>Первая ставка появится здесь.</p></div>
  }

  return (
    <div className="bets-block">
      <div className="section-title-row">
        <h2>История ставок</h2>
        <span>{participantsCount} {participantsCount === 1 ? 'участник' : 'участника'}</span>
      </div>
      <div className="bets-table-wrap">
        <table className="bets-table">
          <thead><tr><th>Место</th><th>Перевозчик</th><th>Ставка</th><th>Время</th><th>Статус</th></tr></thead>
          <tbody>
            {bets.map((bet) => (
              <tr key={bet.uuid} className={`${bet.is_mine ? 'is-mine' : ''} ${bet.is_cancelled ? 'is-cancelled' : ''}`}>
                <td><span className="rank">#{bet.rank}</span></td>
                <td><strong>{bet.carrier}</strong>{bet.is_mine && <small>Ваша компания</small>}</td>
                <td><strong>{formatMoney(bet.price)}</strong><small>{bet.with_vat ? 'с НДС' : 'без НДС'}</small></td>
                <td>{formatDate(bet.created_at)}</td>
                <td>
                  {bet.is_winner && <span className="badge">Победитель</span>}
                  {bet.is_cancelled && <><span className="badge badge--cancelled">Отменена</span><small>{bet.cancel_reason}</small></>}
                  {!bet.is_winner && !bet.is_cancelled && <span className="muted">Активна</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
