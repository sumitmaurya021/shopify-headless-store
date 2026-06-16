import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header/Header';
import HomePage from './pages/HomePage/HomePage';
import ProductsPage from './pages/ProductsPage/ProductsPage';
import ProductPage from './pages/ProductPage/ProductPage';
import CartDrawer from './components/CartDrawer/CartDrawer';
import Chatbot from './components/Chatbot/Chatbot';
import './assets/css/App.css';

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <BrowserRouter>
      <div className="app">
        <Header setIsCartOpen={setIsCartOpen} />
        <CartDrawer isCartOpen={isCartOpen} setIsCartOpen={setIsCartOpen} />
        <Chatbot />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/product/:productId" element={<ProductPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
