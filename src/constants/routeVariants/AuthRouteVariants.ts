import { AuthMode } from '@/constants/AppEnums';
import type { NavigationRoute } from '@/libs/types/ui.types';

type AuthRouteVariantsProps = {
  authMode: AuthMode;
};

export const AuthRouteVariants: Record<
  string,
  NavigationRoute<AuthRouteVariantsProps>
> = {
  auth: {
    id: 'auth',
    route: '/auth/:authMode',
    pathname: (
      { authMode }: AuthRouteVariantsProps = { authMode: AuthMode.LOGIN }
    ) => `/auth/${authMode}`,
  },
};
