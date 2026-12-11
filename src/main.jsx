import React, { lazy, Suspense } from 'react';
import ReactDOM from 'react-dom/client';
import '@fontsource/montserrat/latin-500.css';
import '@fontsource/montserrat/latin-600.css';
import '@fontsource/montserrat/latin-700.css';
import '@fontsource/inter/latin-400.css';
import '@fontsource/inter/latin-500.css';
import '@fontsource/inter/latin-600.css';
import App from './App.jsx';
import CookieBanner from './components/CookieBanner.jsx';
import ErrorBoundary from './components/ErrorBoundary.jsx';
import NotFound from './components/NotFound.jsx';
import { resolveRoute } from './lib/routes.js';
import './index.css';

// Legal copy is ~1,200 lines of JSX. Keep it out of the landing-page bundle.
const LegalPage = lazy(() => import('./components/LegalPage.jsx'));

const route = resolveRoute(window.location.pathname);
if (route.redirect) {
  window.history.replaceState({}, '', route.pathname);
}

function RouteFallback() {
  return (
    <div
      role="status"
      className="flex min-h-screen items-center justify-center bg-[#050816] font-heading text-sm text-[#94A3B8]"
    >
      Loading…
    </div>
  );
}

function Root() {
  if (route.type === 'legal') {
    return (
      <Suspense fallback={<RouteFallback />}>
        <LegalPage pageKey={route.key} />
      </Suspense>
    );
  }

  if (route.type === 'notFound') {
    return <NotFound />;
  }

  return <App />;
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorBoundary>
      <Root />
      <CookieBanner />
    </ErrorBoundary>
  </React.StrictMode>
);
