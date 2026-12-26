import { Button } from '@/components/ui/button';

import { RiHomeGearFill } from 'react-icons/ri';

export const HomePrivateHeader: React.FC = () => {
  // get home header date
  const todayTimestamp = new Date().toLocaleString('en-US', {
    dateStyle: 'full',
  });

  // define proper greeting according to the day time
  const hour = new Date().getHours();

  let greeting = 'morning';
  if ((hour >= 12 && hour <= 23) || (hour >= 0 && hour <= 3)) {
    greeting = hour >= 12 && hour <= 16 ? 'afternoon' : 'evening';
  }

  return (
    <header className="h-112 bg-home-bg bg-cover bg-center bg-no-repeat px-6 py-4">
      <nav className="flex items-center justify-evenly gap-4 text-neutral-100">
        <p className="text-xl">Good {greeting}!</p>
        <small className="ml-auto uppercase"> {todayTimestamp}</small>
        <Button
          variant="secondary"
          className="h-7 gap-1 px-2 font-normal text-neutral-800"
        >
          <RiHomeGearFill className="size-5" />
          <span className="sr-only text-sm md:not-sr-only">Customize</span>
        </Button>
      </nav>
    </header>
  );
};

export default HomePrivateHeader;
