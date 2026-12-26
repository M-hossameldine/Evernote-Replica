import type { ReactElement } from 'react';
import type { IconType } from 'react-icons';

import { cn } from '@/libs/utils/cn';

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';

type SidebarTabMeta = {
  title: string;
  path: string;
  icon: IconType;
};

type SideNavTabProps = {
  tab: SidebarTabMeta;
  isActive: boolean;
  onClick?: () => void;
};

/**
 * Below `lg` the side nav is collapsed to icons: the title is then only for
 * screen readers, and a tooltip shows it on hover or focus.
 */
const SideNavTab = (props: SideNavTabProps): ReactElement => {
  const { tab, isActive, onClick } = props;

  return (
    <li>
      <Tooltip>
        <TooltipTrigger
          aria-current={isActive ? 'page' : undefined}
          onClick={onClick}
          className={cn(
            'flex h-9 w-full items-center justify-center gap-1.5 py-1 lg:justify-start lg:pl-5',
            isActive ? 'bg-neutral-700' : 'hover:bg-neutral-700'
          )}
        >
          <tab.icon className="text-lg" />
          <span className="text-sm whitespace-nowrap max-lg:sr-only">
            {tab.title}
          </span>
        </TooltipTrigger>
        <TooltipContent
          side="right"
          sideOffset={8}
          className="bg-neutral-800 px-3 py-2 text-sm text-neutral-300 lg:hidden [&_svg]:bg-neutral-800 [&_svg]:fill-neutral-800"
        >
          {tab.title}
        </TooltipContent>
      </Tooltip>
    </li>
  );
};

export default SideNavTab;
