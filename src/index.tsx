import 'slick-carousel/slick/slick-theme.css';
import 'slick-carousel/slick/slick.css';
import './index.css';

import React from 'react';
import { createRoot } from 'react-dom/client';
import reportWebVitals from './reportWebVitals';

import { StoreProvider } from './components/providers/store.provider';
import { RoutingProvider } from './components/providers/routing.provider';
import App from './App';

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Can not find the root element!');
}

const root = createRoot(rootElement);

root.render(
  <React.StrictMode>
    <StoreProvider>
      <RoutingProvider>
        <App />
      </RoutingProvider>
    </StoreProvider>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
