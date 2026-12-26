import { useMemo, useCallback } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

import {
  useActiveNotes,
  useTrashNotes,
} from '@/modules/notes/_hooks/use-notes';

import { TooltipProvider } from '@/components/ui/tooltip';
import SideNavTab from './side-nav-tab';

import { SidebarConfigs } from '@/libs/consts/sidebar-configs.consts';

export const SideNavTabs: React.FC = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const { notes } = useActiveNotes();
  const { notes: trashNotes } = useTrashNotes();

  const firstNoteId = notes[0]?.id || 'empty';
  const firstTrashNoteId = trashNotes[0]?.id || 'empty';

  const isActiveTab = useCallback(
    (tabId: string) =>
      (pathname?.substr(1)?.split?.('/') ?? []).includes(tabId),
    [pathname]
  );

  const sidebarRoutes = useMemo(() => {
    return SidebarConfigs({ firstNoteId, firstTrashNoteId });
  }, [firstNoteId, firstTrashNoteId]);

  return (
    <TooltipProvider>
      <ul className="flex flex-col">
        {sidebarRoutes.map(route => (
          <SideNavTab
            key={route.title}
            tab={route}
            onClick={() => navigate(route.path)}
            isActive={isActiveTab(route.id)}
          />
        ))}
      </ul>
    </TooltipProvider>
  );
};

export default SideNavTabs;
