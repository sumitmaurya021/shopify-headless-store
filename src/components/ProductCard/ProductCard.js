import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '@shopify/hydrogen-react';
import '../../assets/css/ProductCard.css';

function ProductCard({ product }) {
  const { linesAdd } = useCart();
  const [adding, setAdding] = useState(false);
  const [added, setAdded] = useState(false);

  // Extract and decode variant ID from shopify-buy product
  const rawVariantId = product.variants[0]?.id;
  const variantId = rawVariantId 
    ? (rawVariantId.startsWith('gid://') ? rawVariantId : atob(rawVariantId)) 
    : undefined;

  const handleAddToCart = (e) => {
    e.preventDefault(); // Prevent Link navigation
    if (!variantId) return;

    setAdding(true);
    linesAdd([{ merchandiseId: variantId, quantity: 1 }]);
    
    // Simulate optimistic UI state for the button
    setTimeout(() => {
      setAdding(false);
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    }, 500);
  };

  return (
    <div className="product-card" id={`product-${product.id}`}>
      <Link to={`/product/${encodeURIComponent(product.id)}`} className="product-card__link">
        <div className="product-card__image-wrapper">
          <img
            src={product.images[0]?.src}
            alt={product.title}
            className="product-card__image"
          />
          <div className="product-card__overlay">
            <span className="product-card__view-text">View Details</span>
          </div>
        </div>
        <div className="product-card__info">
          <h3 className="product-card__title">{product.title}</h3>
          <p className="product-card__price">
            ₹{product.variants[0]?.price.amount}
          </p>
        </div>
      </Link>
      <div className="product-card__actions">
        <button
          onClick={handleAddToCart}
          className={`product-card__btn ${added ? 'product-card__btn--added' : ''}`}
          disabled={adding || !variantId}
        >
          {adding ? 'Adding...' : added ? 'Added!' : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
