import React from 'react';
import { Link } from 'react-router-dom';
import { useShopify } from '../../ShopifyProvider';
import ProductCard from '../ProductCard/ProductCard';
import '../../assets/css/FeaturedProducts.css';

function FeaturedProducts() {
  const { products, loading, addToCart } = useShopify();

  // Show a maximum of 4 products for the featured section
  const featured = products ? products.slice(0, 4) : [];

  if (loading || featured.length === 0) {
    return null; // Do not render section if loading or no products
  }

  return (
    <section className="featured-section">
      <div className="featured__header">
        <h2 className="featured__title">
          Trending <span className="featured__title-accent">Now</span>
        </h2>
        <Link to="/products" className="featured__view-all">
          View All Products →
        </Link>
      </div>

      <div className="featured__grid">
        {featured.map((product) => (
          <ProductCard key={product.id} product={product} addToCart={addToCart} />
        ))}
      </div>
    </section>
  );
}

export default FeaturedProducts;
