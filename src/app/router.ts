import { createRootRoute, createRoute, createRouter } from '@tanstack/react-router'

import { auctionSearchSchema } from '../features/auction-filters/model/search'
import { AuctionDetailPage } from '../pages/auction-detail/auction-detail-page.component'
import { AuctionsPage } from '../pages/auctions/auctions-page.component'
import { PlaceBetPage } from '../pages/place-bet/place-bet-page.component'
import { RootLayout } from './root-layout.component'

const rootRoute = createRootRoute({
  component: RootLayout,
})

const auctionsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  validateSearch: (search) => auctionSearchSchema.parse(search),
  component: AuctionsPage,
})

const auctionDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/auctions/$auctionUuid',
  component: AuctionDetailPage,
})

const placeBetRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/auctions/$auctionUuid/bid',
  component: PlaceBetPage,
})

const routeTree = rootRoute.addChildren([auctionsRoute, auctionDetailRoute, placeBetRoute])

export const router = createRouter({
  routeTree,
  defaultPreload: 'intent',
  defaultPreloadStaleTime: 0,
})

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}
