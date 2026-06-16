import React from 'react';
import { Link } from 'react-router-dom';
import { useShopify } from '../../ShopifyProvider';
import ProductCard from '../ProductCard/ProductCard';
import '../../assets/css/FeaturedProducts.css';

function FeaturedProducts() {
  const { products, loading } = useShopify();

  // Show a maximum of 4 products for the featured section
  const featured = products ? products.slice(0, 4) : [];

  if (loading || featured.length === 0) {
    return null; // Do not render section if loading or no products
  }

  return (
    <section className="featured-products">
      <div className="featured-products__header">
        <div className="featured-products__subtitle">TOP PICKS</div>
        <h2 className="featured-products__title">Trending Now</h2>
      </div>

      <div className="featured-products__grid">
        {featured.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <div className="featured-products__cta">
        <Link to="/products" className="featured-products__cta-btn">
          View All Products →
        </Link>
      </div>
    </section>
  );
}

export default FeaturedProducts;
