import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useCart } from '@shopify/hydrogen-react';
import { useShopify } from '../../ShopifyProvider';
import '../../assets/css/ProductPage.css';

function ProductPage() {
  const { productId } = useParams();
  const { products, loading } = useShopify();
  const { linesAdd } = useCart();
  
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState(0);
  const [addingToCart, setAddingToCart] = useState(false);
  const [added, setAdded] = useState(false);

  const product = products.find((p) => p.id === productId);

  // Reset state when product changes
  useEffect(() => {
    setSelectedImage(0);
    setSelectedVariant(0);
    setAdded(false);
  }, [productId]);

  if (loading) {
    return (
      <div className="app-loader">
        <div className="app-loader__spinner" />
        <p>Loading product...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="product-page__not-found">
        <span className="product-page__not-found-icon">😕</span>
        <h2>Product Not Found</h2>
        <p>The product you're looking for doesn't exist.</p>
        <Link to="/" className="product-page__back-btn">
          ← Back to Home
        </Link>
      </div>
    );
  }

  const images = product.images || [];
  const variants = product.variants || [];
  const currentVariant = variants[selectedVariant];
  
  const rawVariantId = currentVariant?.id;
  const variantId = rawVariantId 
    ? (rawVariantId.startsWith('gid://') ? rawVariantId : atob(rawVariantId)) 
    : undefined;

  const handleAddToCart = () => {
    if (!variantId) return;
    setAddingToCart(true);
    linesAdd([{ merchandiseId: variantId, quantity: 1 }]);
    
    setTimeout(() => {
      setAddingToCart(false);
      setAdded(true);
      setTimeout(() => setAdded(false), 2500);
    }, 500);
  };

  return (
    <main className="product-page">
      {/* Breadcrumb */}
      <nav className="product-page__breadcrumb" aria-label="Breadcrumb">
        <Link to="/" className="product-page__breadcrumb-link">Home</Link>
        <span className="product-page__breadcrumb-separator">/</span>
        <span className="product-page__breadcrumb-current">{product.title}</span>
      </nav>

      <div className="product-page__content">
        {/* Image Gallery */}
        <div className="product-page__gallery">
          <div className="product-page__main-image-wrapper">
            <img
              src={images[selectedImage]?.src}
              alt={product.title}
              className="product-page__main-image"
            />
          </div>

          {images.length > 1 && (
            <div className="product-page__thumbnails">
              {images.map((img, index) => (
                <button
                  key={index}
                  className={`product-page__thumbnail ${index === selectedImage ? 'product-page__thumbnail--active' : ''}`}
                  onClick={() => setSelectedImage(index)}
                  aria-label={`View image ${index + 1}`}
                >
                  <img src={img.src} alt={`${product.title} - ${index + 1}`} />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Details */}
        <div className="product-page__details">
          <h1 className="product-page__title">{product.title}</h1>

          <p className="product-page__price">
            ₹{currentVariant?.price?.amount || '—'}
          </p>

          {/* Variants */}
          {variants.length > 1 && (
            <div className="product-page__variants">
              <label className="product-page__variants-label">Variant</label>
              <div className="product-page__variants-list">
                {variants.map((variant, index) => (
                  <button
                    key={variant.id}
                    className={`product-page__variant-btn ${index === selectedVariant ? 'product-page__variant-btn--active' : ''}`}
                    onClick={() => setSelectedVariant(index)}
                  >
                    {variant.title}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Description */}
          {product.description && (
            <div className="product-page__description">
              <h3 className="product-page__description-title">Description</h3>
              <p className="product-page__description-text">{product.description}</p>
            </div>
          )}

          {/* Add to Cart */}
          <button
            className={`product-page__add-btn ${added ? 'product-page__add-btn--added' : ''}`}
            onClick={handleAddToCart}
            disabled={addingToCart || !variantId}
          >
            {addingToCart ? (
              <>
                <span className="product-page__add-btn-spinner" />
                Adding...
              </>
            ) : added ? (
              '✓ Added to Cart!'
            ) : (
              'Add to Cart'
            )}
          </button>

          {/* Back link */}
          <Link to="/" className="product-page__continue-link">
            ← Continue Shopping
          </Link>
        </div>
      </div>
    </main>
  );
}

export default ProductPage;
