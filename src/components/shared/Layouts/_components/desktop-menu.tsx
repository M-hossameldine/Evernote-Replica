import { Link } from 'react-router-dom';

import { Button } from '@/components/ui/button';

import { FaBars } from 'react-icons/fa';
import HorizontalLogo from '@/assets/images/logo/horizontal-logo.svg';

import { AuthMode } from '@/libs/consts/auth.consts';
import { ROUTING_CONFIGS } from '@/libs/consts/routing.consts';

type Props = { onShowMenu: () => void };

export const DesktopMenu = (props: Props): React.ReactElement => {
  return (
    <div className="container mx-auto flex max-w-300 items-center p-5">
      <Link
        to={ROUTING_CONFIGS.publicHomePage.pathname()}
        className="title-font mr-auto flex items-center font-medium text-gray-900"
      >
        <img src={HorizontalLogo} alt="Evernote logo" />
      </Link>

      {/* top menu nav */}

      {/* Utility nav */}
      <nav className="ml-auto flex items-center text-base">
        <ul className="hidden items-center gap-3 lg:flex">
          <Link
            to={ROUTING_CONFIGS.auth.pathname({ authMode: AuthMode.LOGIN })}
            className="text-lg font-semibold text-neutral-700 hover:text-green-600"
          >
            Log In
          </Link>
          <Button
            asChild
            variant="brand-outline"
            size="cta"
            className="px-[4em] py-[0.5em] font-normal"
          >
            <Link to={ROUTING_CONFIGS.download.pathname()}>Download</Link>
          </Button>
        </ul>
        <Button
          variant="ghost"
          size="icon-lg"
          aria-label="Open menu"
          className="-mr-1.5 lg:hidden"
          onClick={props.onShowMenu}
        >
          <FaBars className="size-6" />
        </Button>
      </nav>
    </div>
  );
};

export default DesktopMenu;
