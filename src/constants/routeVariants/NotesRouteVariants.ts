import { NoteStatus } from '../AppEnums';
import type { NavigationRoute } from '@/libs/types/ui.types';

type NotesRouteVariantsProps = {
  noteId: string;
};

export const NotesRouteVariants: Record<
  string,
  NavigationRoute<NotesRouteVariantsProps>
> = {
  activeNotes: {
    route: `/notes/${NoteStatus.ACTIVE}/:noteId`,
    pathname: ({ noteId }: NotesRouteVariantsProps = { noteId: '' }) =>
      `/notes/${NoteStatus.ACTIVE}/${noteId}`,
    id: NoteStatus.ACTIVE,
  },
  homeNote: {
    route: `/home/note/:noteId`,
    pathname: ({ noteId }: NotesRouteVariantsProps = { noteId: '' }) =>
      `/home/note/${noteId}`,
    id: 'home',
  },
  trashNotes: {
    route: `/notes/${NoteStatus.TRASH}/:noteId`,
    pathname: ({ noteId }: NotesRouteVariantsProps = { noteId: '' }) =>
      `/notes/${NoteStatus.TRASH}/${noteId}`,
    id: NoteStatus.TRASH,
  },
};
