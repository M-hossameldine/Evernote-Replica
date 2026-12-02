import type { IconType } from 'react-icons';

export type NavigationRoute<TOptionalParams = void> = {
  route: string;
  pathname: (optionalParams?: TOptionalParams) => string;
  id: string;
};

/**
 * Base shape for a map of routes where every route can take its own params type.
 * Use with `satisfies` (not as a type annotation) so each route keeps its exact
 * `pathname` signature and the map keeps its literal keys.
 * `never` works here because any `pathname(params?: X)` is assignable to `pathname(params?: never)`.
 */
export type NavigationRoutesMap = Record<string, NavigationRoute<never>>;

export type NavTabRouteConfig = {
  title: string;
  icon: IconType;
  path: string;
  id: string; // unique route path identifier to distinguish between routes
};
