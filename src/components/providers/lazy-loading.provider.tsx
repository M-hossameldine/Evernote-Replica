import { Suspense } from 'react';

import { ScreenLoading } from '@/components/shared/Loading';

type LazyLoadingProviderProps = {
  children: React.ReactNode;
};

export const LazyLoadingProvider = ({ children }: LazyLoadingProviderProps) => {
  return <Suspense fallback={<ScreenLoading />}>{children}</Suspense>;
};
