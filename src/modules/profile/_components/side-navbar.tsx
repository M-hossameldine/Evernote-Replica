import { useAppSelector } from '@/store';
import { selectUser } from '@/store/slices/auth.slice';
import { useLogoutMutation } from '@/libs/apis/auth.apis';

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { AddNewNoteTab } from './add-new-note-tab';
import { SideNavTabs } from './side-nav-tabs';

import { IoIosArrowDown } from 'react-icons/io';
import { FaUserCircle } from 'react-icons/fa';

const SideNavBar: React.FC = () => {
  const userInfo = useAppSelector(selectUser);
  const [logoutMutation] = useLogoutMutation();

  return (
    <div
      className={`flex h-screen w-14 flex-col bg-neutral-800 text-neutral-300 lg:w-56`}
    >
      {/* sidebar header */}
      <header className="flex flex-col gap-2 p-3">
        {/* User Account */}
        <DropdownMenu>
          <DropdownMenuTrigger className="mb-1.5 flex w-full gap-2">
            <FaUserCircle className="shrink-0 text-3xl" />
            <span className="flex w-full items-center justify-between gap-1">
              <span className="w-36 scale-0 truncate overflow-hidden text-start transition ease-out lg:scale-100">
                <small className="scale-0 text-start transition ease-out lg:scale-100">
                  {userInfo?.email}
                </small>
              </span>
              <IoIosArrowDown size="10" className="shrink-0" />
            </span>
          </DropdownMenuTrigger>
          <DropdownMenuContent sideOffset={12}>
            <DropdownMenuItem onSelect={() => logoutMutation({})}>
              Sign out {userInfo?.email}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Add/Create Tab */}
        <AddNewNoteTab />
      </header>

      <SideNavTabs />
    </div>
  );
};

export default SideNavBar;
