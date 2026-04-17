import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { AppShell } from '../components/layout/AppShell';
import { MarketplacePage } from '../pages/MarketplacePage';
import { SubMarketplacePage } from '../pages/SubMarketplacePage';
import { ListingDetailPage } from '../pages/ListingDetailPage';
import { Browse } from '../pages/Browse';

const router = createBrowserRouter([
  {
    path: '/',
    element: <AppShell />,
    children: [
      {
        index: true,
        element: <MarketplacePage />,
      },
      {
        path: 'marketplace',
        element: <MarketplacePage />,
      },
      {
        path: 'marketplace/:subSlug',
        element: <SubMarketplacePage />,
      },
      {
        path: 'listing/:slug',
        element: <ListingDetailPage />,
      },
      {
        path: 'browse',
        element: <Browse />,
      },
    ],
  },
]);

export function AppRoutes() {
  return <RouterProvider router={router} />;
}
