import { useState } from 'react';

import { useEventListener } from '@/hooks/use-event-listener';

import { DesktopMenu } from './desktop-menu';

export const GuestNavbar: React.FC = () => {
  const [navBoxShadow, setNavBoxShadow] = useState(false);

  // set Desktop Nav box shadow
  const windowScrollHandler = () => {
    window.scrollY >= 0 && window.scrollY <= 100
      ? setNavBoxShadow(false)
      : setNavBoxShadow(true);
  };

  useEventListener('scroll', windowScrollHandler);

  const boxShadowStyle = navBoxShadow ? 'shadow-md' : '';

  return (
    <div
      className={`fixed top-0 left-0 z-10 w-full bg-white text-gray-600 ${boxShadowStyle} body-font transition-all duration-100`}
    >
      <DesktopMenu />
    </div>
  );
};

export default GuestNavbar;
