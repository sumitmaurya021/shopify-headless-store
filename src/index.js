import React from 'react';
import ReactDOM from 'react-dom/client';
import { ShopifyProvider, CartProvider } from '@shopify/hydrogen-react';
import './assets/css/index.css';
import App from './App';
import { GlobalProductsProvider } from './ShopifyProvider';
import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ShopifyProvider
    storeDomain={`https://${process.env.REACT_APP_SHOPIFY_STORE_DOMAIN}`}
    storefrontToken={process.env.REACT_APP_SHOPIFY_TOKEN}
    storefrontApiVersion="2024-01"
    countryIsoCode="IN"
    languageIsoCode="EN"
  >
    <CartProvider>
      <GlobalProductsProvider>
        <App />
      </GlobalProductsProvider>
    </CartProvider>
  </ShopifyProvider>
);

reportWebVitals();
