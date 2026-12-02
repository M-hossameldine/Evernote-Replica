import type { NavigationRoutesMap } from '../types/ui.types';

import { AuthMode } from './auth.consts';
import { NoteStatus } from './notes.consts';

type AuthRouteParams = {
  authMode: AuthMode;
};
type NotesRouteProps = {
  noteId: string;
};

export const ROUTING_CONFIGS = {
  // Guest routes
  publicHomePage: {
    route: `/`,
    pathname: () => `/`,
    id: 'landing-page',
  },
  download: {
    route: `/download`,
    pathname: () => `/download`,
    id: 'download',
  },

  // auth routes
  auth: {
    id: 'auth',
    route: '/auth/:authMode',
    pathname: ({ authMode }: AuthRouteParams = { authMode: AuthMode.LOGIN }) =>
      `/auth/${authMode}`,
  },

  // Profile routes
  userHomePage: {
    route: `/home`,
    pathname: () => `/home`,
    id: 'user-home-page',
  },

  // Notes routes
  activeNotes: {
    route: `/notes/${NoteStatus.ACTIVE}/:noteId`,
    pathname: ({ noteId }: NotesRouteProps = { noteId: '' }) =>
      `/notes/${NoteStatus.ACTIVE}/${noteId}`,
    id: NoteStatus.ACTIVE,
  },
  homeNote: {
    route: `/home/note/:noteId`,
    pathname: ({ noteId }: NotesRouteProps = { noteId: '' }) =>
      `/home/note/${noteId}`,
    id: 'home',
  },
  trashNotes: {
    route: `/notes/${NoteStatus.TRASH}/:noteId`,
    pathname: ({ noteId }: NotesRouteProps = { noteId: '' }) =>
      `/notes/${NoteStatus.TRASH}/${noteId}`,
    id: NoteStatus.TRASH,
  },
} satisfies NavigationRoutesMap;
