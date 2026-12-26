import { Link } from 'react-router-dom';

import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';

import HorizontalLogo from '@/assets/images/logo/horizontal-logo.svg';
import { FaBars } from 'react-icons/fa';
import { GrClose } from 'react-icons/gr';

import { ROUTING_CONFIGS } from '@/libs/consts/routing.consts';
import { AuthMode } from '@/libs/consts/auth.consts';

type PropsType = {
  /** Styles the button that opens the menu. */
  className?: string;
};

/** The guest navigation on small screens: a menu button and its side panel. */
export const MobileMenu = ({ className }: PropsType): React.ReactElement => {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon-lg"
          aria-label="Open menu"
          className={className}
        >
          <FaBars className="size-6" />
        </Button>
      </SheetTrigger>

      <SheetContent
        aria-describedby={undefined}
        showCloseButton={false}
        className="gap-0 p-5 data-[side=right]:w-full data-[side=right]:border-l-0 data-[side=right]:sm:max-w-104"
      >
        <SheetTitle className="sr-only">Menu</SheetTitle>

        <div className="mb-5 flex items-center justify-between md:mb-0">
          <SheetClose asChild>
            <Link
              to={ROUTING_CONFIGS.publicHomePage.pathname()}
              className="font-medium xs:hidden"
            >
              <img src={HorizontalLogo} alt="Evernote logo" />
            </Link>
          </SheetClose>
          <SheetClose asChild>
            <Button
              variant="ghost"
              size="icon-lg"
              aria-label="Close menu"
              className="-mr-1.5 ml-auto"
            >
              <GrClose className="size-6" />
            </Button>
          </SheetClose>
        </div>
        <nav>
          <ul className="font-bold uppercase">
            <li className="border-b border-neutral-100 py-4 text-sm text-neutral-700 hover:text-green-550">
              <SheetClose asChild>
                <Link
                  to={ROUTING_CONFIGS.auth.pathname({
                    authMode: AuthMode.LOGIN,
                  })}
                  className="mr-5 font-bold text-neutral-700 hover:text-green-550"
                >
                  Log In
                </Link>
              </SheetClose>
            </li>

            {/* download App */}
            <li>
              <Button
                asChild
                variant="brand-outline"
                size="cta"
                className="mx-auto mt-12 flex w-fit px-[5em] py-[0.5em] text-sm"
              >
                <SheetClose asChild>
                  <Link to={ROUTING_CONFIGS.download.pathname()}>Download</Link>
                </SheetClose>
              </Button>
            </li>
          </ul>
        </nav>
      </SheetContent>
    </Sheet>
  );
};

export default MobileMenu;
