import React from 'react';
import { Link } from 'react-router-dom';
import { useShopify } from '../../ShopifyProvider';
import ProductCard from '../../components/ProductCard/ProductCard';
import '../../assets/css/ProductsPage.css';

function ProductsPage() {
  const { products, loading, addToCart } = useShopify();

  const handleAddToCart = (variantId) => {
    addToCart(variantId).then(() => {
      alert("Product added to cart!");
    });
  };

  if (loading) {
    return (
      <div className="app-loader">
        <div className="app-loader__spinner" />
        <p>Loading Products...</p>
      </div>
    );
  }

  return (
    <main className="products-page">
      {/* Page Header */}
      <section className="products-page__header">
        <h1 className="products-page__title">
          All <span className="products-page__title-accent">Products</span>
        </h1>
        <p className="products-page__subtitle">
          Browse our entire collection — {products.length} products available
        </p>
      </section>

      {/* Products Grid */}
      <section className="products-page__grid-section">
        <div className="products-page__grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} addToCart={addToCart} />
          ))}
        </div>
      </section>
    </main>
  );
}

export default ProductsPage;
