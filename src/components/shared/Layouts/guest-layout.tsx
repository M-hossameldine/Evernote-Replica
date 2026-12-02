import { useMatch } from 'react-router-dom';

import { GuestNavbar } from '@/components/shared/Layouts/_components/guest-navbar';

import { AuthRouteVariants } from '@/constants/routeVariants';

type GuestLayoutProps = {
  children: React.ReactNode;
  className?: string;
};

export const GuestLayout = ({ children, className = '' }: GuestLayoutProps) => {
  const match = useMatch(AuthRouteVariants.auth.route);
  const isAuthPage = !!match;

  return (
    <main className={`${className} min-h-screen ${isAuthPage ? '' : 'pt-12'}`}>
      {isAuthPage ? null : <GuestNavbar />}
      {children}
    </main>
  );
};
