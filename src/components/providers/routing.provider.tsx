import { BrowserRouter } from 'react-router-dom';

type RoutingProviderProps = {
  children: React.ReactNode;
};

export const RoutingProvider = ({ children }: RoutingProviderProps) => {
  return <BrowserRouter>{children}</BrowserRouter>;
};
