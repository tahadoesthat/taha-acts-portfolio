import React from 'react';
import ReactDOM from 'react-dom/client';
import '@fontsource/montserrat/500.css';
import '@fontsource/montserrat/600.css';
import '@fontsource/montserrat/700.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import App from './App.jsx';
import WelcomePage from './components/WelcomePage.jsx';
import CheckoutPage from './components/CheckoutPage.jsx';
import './index.css';

const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
const isWelcomePage = pathname === '/welcome';
const isCheckoutPage = pathname === '/checkout';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {isWelcomePage ? (
      <WelcomePage />
    ) : isCheckoutPage ? (
      <CheckoutPage />
    ) : (
      <App />
    )}
  </React.StrictMode>
);
