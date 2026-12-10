import React from 'react';
import ReactDOM from 'react-dom/client';
import '@fontsource/montserrat/500.css';
import '@fontsource/montserrat/600.css';
import '@fontsource/montserrat/700.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import App from './App.jsx';
import LegalPage from './components/LegalPage.jsx';
import CookieBanner from './components/CookieBanner.jsx';
import './index.css';

const aliases = {
  '/privacy': '/privacy-policy',
  '/refund': '/refund-policy',
  '/refunds': '/refund-policy',
  '/terms': '/terms-of-service',
  '/cookies': '/cookie-policy',
  '/cookie': '/cookie-policy',
  '/checkout': '/',
  '/welcome': '/',
};

const rawPathname = window.location.pathname.replace(/\/+$/, '') || '/';
const pathname = aliases[rawPathname] ?? rawPathname;

if (aliases[rawPathname]) {
  window.history.replaceState({}, '', pathname);
}

const legalRoutes = {
  '/privacy-policy': 'privacy',
  '/refund-policy': 'refund',
  '/terms-of-service': 'terms',
  '/cookie-policy': 'cookie',
};

const legalPageKey = legalRoutes[pathname] ?? null;

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {legalPageKey ? <LegalPage pageKey={legalPageKey} /> : <App />}
    <CookieBanner />
  </React.StrictMode>
);