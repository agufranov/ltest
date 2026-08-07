import type {
  AuctionDetail,
  AuctionListRequest,
  AuctionListResponse,
  BetsResponse,
  City,
  SetBetRequest,
  ValidationErrorResponse,
} from './contracts'

export class ApiError extends Error {
  constructor(
    public readonly status: number,
    public readonly payload: ValidationErrorResponse | null,
  ) {
    super(payload?.message ?? 'Не удалось выполнить запрос')
  }
}

async function request<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    ...init,
    headers: { 'Content-Type': 'application/json', ...init?.headers },
  })

  if (!response.ok) {
    const payload = (await response.json().catch(() => null)) as ValidationErrorResponse | null
    throw new ApiError(response.status, payload)
  }

  return response.json() as Promise<T>
}

export const auctionsApi = {
  list: (filters: AuctionListRequest) =>
    request<AuctionListResponse>('/api/auctions/list', {
      method: 'POST',
      body: JSON.stringify(filters),
    }),
  detail: (auctionUuid: string) => request<AuctionDetail>(`/api/auctions/${auctionUuid}`),
  bets: (auctionUuid: string) => request<BetsResponse>(`/api/auctions/${auctionUuid}/bets`),
  setBet: (auctionUuid: string, payload: SetBetRequest) =>
    request<AuctionDetail>(`/api/auctions/${auctionUuid}/bets`, {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  cities: () => request<City[]>('/api/dictionaries/cities'),
}
