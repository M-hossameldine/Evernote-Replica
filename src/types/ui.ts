import type { IconType } from 'react-icons';

export type NavigationRoute<TOptionalParams = void> = {
  route: string;
  pathname: (optionalParams?: TOptionalParams) => string;
  id: string;
};

export type NavTabRouteConfig = {
  title: string;
  icon: IconType;
  path: string;
  id: string; // unique route path identifier to distinguish between routes
};
