import React from 'react';
import ReactDOM from 'react-dom/client';
import './assets/css/index.css';
import App from './App';
import { ShopifyProvider } from './ShopifyProvider';
import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ShopifyProvider>
    <App />
  </ShopifyProvider>
);

reportWebVitals();
