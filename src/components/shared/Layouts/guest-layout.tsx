import { useMatch } from 'react-router-dom';

import { GuestNavbar } from '@/components/shared/Layouts/_components/guest-navbar';

import { ROUTING_CONFIGS } from '@/libs/consts/routing.consts';

type GuestLayoutProps = {
  children: React.ReactNode;
  className?: string;
};

export const GuestLayout = ({ children, className = '' }: GuestLayoutProps) => {
  const match = useMatch(ROUTING_CONFIGS.auth.route);
  const isAuthPage = !!match;

  return (
    <main className={`${className} min-h-screen ${isAuthPage ? '' : 'pt-12'}`}>
      {isAuthPage ? null : <GuestNavbar />}
      {children}
    </main>
  );
};
