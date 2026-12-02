import type { NavigationRoute } from '@/libs/types/ui.types';

export const CommonRouteVariants: Record<string, NavigationRoute> = {
  publicHomePage: {
    route: `/`,
    pathname: () => `/`,
    id: 'landing-page',
  },
  download: {
    route: `/download`,
    pathname: () => `/download`,
    id: 'download',
  },
  userHomePage: {
    route: `/home`,
    pathname: () => `/home`,
    id: 'user-home-page',
  },
} as const;
