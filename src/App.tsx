import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';

import { useInitAppAuth } from '@/libs/apis/auth.apis';
import {
  useGetActiveNotesQuery,
  useGetTrashNotesQuery,
} from '@/libs/apis/notes.apis';

import { LazyLoadingProvider } from '@/components/providers/lazy-loading.provider';
import { UserLayout } from '@/components/shared/Layouts/user-layout';
import { GuestLayout } from '@/components/shared/Layouts/guest-layout';
import Notification from '@/components/shared/Notification';
import { ScreenLoading } from '@/components/shared/Loading';

import {
  CommonRouteVariants,
  AuthRouteVariants,
  NotesRouteVariants,
} from '@/constants/routeVariants';

const PublicHomePage = React.lazy(() => import('./modules/guest/landing-page'));
const UserProfile = React.lazy(() => import('./modules/profile/user-profile'));
const UserAuthPage = React.lazy(() => import('./modules/auth/user-auth'));

// Notes Pages
const NotesPage = React.lazy(() => import('./modules/notes/active-notes'));
const TrashPage = React.lazy(() => import('./modules/notes/trash-notes'));
const DownloadPage = React.lazy(() => import('./modules/guest/download-page'));

function App() {
  const { isAuthorized, isLoading: isLoadingAuth } = useInitAppAuth();
  // Load both note lists up front; pages read them from the RTK Query cache.
  const { isLoading: isLoadingNotes } = useGetActiveNotesQuery(undefined, {
    skip: !isAuthorized,
  });
  const { isLoading: isLoadingTrashNotes } = useGetTrashNotesQuery(undefined, {
    skip: !isAuthorized,
  });

  const initialLoading = isLoadingAuth || isLoadingNotes || isLoadingTrashNotes;

  const Layout = isAuthorized ? UserLayout : GuestLayout;

  return (
    <>
      <Notification />

      {initialLoading ? (
        <ScreenLoading />
      ) : !isAuthorized ? (
        <LazyLoadingProvider>
          <Layout>
            <Routes>
              <Route
                path={CommonRouteVariants.publicHomePage.route}
                element={<PublicHomePage />}
              />
              <Route
                path={CommonRouteVariants.download.route}
                element={<DownloadPage />}
              />
              <Route
                path={AuthRouteVariants.auth.route}
                element={<UserAuthPage />}
              />
              <Route
                path="*"
                element={
                  <Navigate to={CommonRouteVariants.publicHomePage.route} />
                }
              />
            </Routes>
          </Layout>
        </LazyLoadingProvider>
      ) : (
        <Layout>
          <LazyLoadingProvider>
            <Routes>
              <Route
                path={CommonRouteVariants.userHomePage.route}
                element={<UserProfile />}
              />
              <Route
                path={NotesRouteVariants.activeNotes.route}
                element={<NotesPage />}
              />
              <Route
                path={NotesRouteVariants.homeNote.route}
                element={<NotesPage />}
              />
              <Route
                path={NotesRouteVariants.trashNotes.route}
                element={<TrashPage />}
              />
              <Route
                path="*"
                element={
                  <Navigate to={CommonRouteVariants.userHomePage.route} />
                }
              />
            </Routes>
          </LazyLoadingProvider>
        </Layout>
      )}
    </>
  );
}

export default App;
