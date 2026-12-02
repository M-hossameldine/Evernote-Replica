import { ROUTING_CONFIGS } from '@/libs/consts/routing.consts';

import { AiFillHome } from 'react-icons/ai';
import { FaTrash } from 'react-icons/fa';
import { IoIosPaper } from 'react-icons/io';

import type { NavTabRouteConfig } from '@/libs/types/ui.types';

type SidebarConfigProps = {
  firstNoteId: string;
  firstTrashNoteId: string;
};

export const SidebarConfigs = ({
  firstNoteId,
  firstTrashNoteId,
}: SidebarConfigProps): NavTabRouteConfig[] => [
  {
    id: ROUTING_CONFIGS.userHomePage.id,
    title: 'Home',
    icon: AiFillHome,
    path: ROUTING_CONFIGS.userHomePage.pathname(),
  },
  {
    id: ROUTING_CONFIGS.activeNotes.id,
    title: 'Notes',
    icon: IoIosPaper,
    path: ROUTING_CONFIGS.activeNotes.pathname({ noteId: firstNoteId }),
  },
  {
    id: ROUTING_CONFIGS.trashNotes.id,
    title: 'Trash',
    icon: FaTrash,
    path: ROUTING_CONFIGS.trashNotes.pathname({
      noteId: firstTrashNoteId,
    }),
  },
];
