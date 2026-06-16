import React, { useState, useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useCart } from '@shopify/hydrogen-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useShopify } from '../../ShopifyProvider';
import '../../assets/css/ProductPage.css';

function ProductPage() {
  const { productId } = useParams();
  const { products, loading } = useShopify();
  const { linesAdd } = useCart();
  
  const [selectedImage, setSelectedImage] = useState(0);
  const [addingToCart, setAddingToCart] = useState(false);
  const [added, setAdded] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('details');

  const [selectedOptions, setSelectedOptions] = useState({});

  const product = products.find((p) => p.id === productId);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [productId]);

  useEffect(() => {
    if (product?.options) {
      const defaultOptions = {};
      product.options.forEach(opt => {
        defaultOptions[opt.name] = opt.values[0]?.value;
      });
      setSelectedOptions(defaultOptions);
    }
    setSelectedImage(0);
    setAdded(false);
    setQuantity(1);
    setActiveTab('details');
  }, [productId, product]);

  const images = product?.images || [];
  const options = product?.options || [];
  const variants = product?.variants || [];

  const currentVariant = useMemo(() => {
    if (!variants.length) return null;
    return variants.find(variant => {
      if (!variant.selectedOptions) return false;
      return variant.selectedOptions.every(
        opt => selectedOptions[opt.name] === opt.value
      );
    }) || variants[0];
  }, [variants, selectedOptions]);

  const rawVariantId = currentVariant?.id;
  const variantId = rawVariantId 
    ? (rawVariantId.startsWith('gid://') ? rawVariantId : atob(rawVariantId)) 
    : undefined;

  const handleOptionChange = (optionName, value) => {
    setSelectedOptions(prev => {
      const nextOptions = { ...prev, [optionName]: value };
      const nextVariant = variants.find(v => 
        v.selectedOptions?.every(opt => nextOptions[opt.name] === opt.value)
      );
      if (nextVariant?.image?.src) {
        const imgIndex = images.findIndex(img => img.src === nextVariant.image.src);
        if (imgIndex !== -1) {
          setSelectedImage(imgIndex);
        }
      }
      return nextOptions;
    });
  };

  const handleQuantityChange = (delta) => {
    setQuantity(prev => Math.max(1, prev + delta));
  };

  const handleAddToCart = () => {
    if (!variantId) return;
    setAddingToCart(true);
    linesAdd([{ merchandiseId: variantId, quantity }]);
    
    setTimeout(() => {
      setAddingToCart(false);
      setAdded(true);
      setTimeout(() => setAdded(false), 2500);
    }, 600);
  };

  const handleBuyNow = () => {
    if (!variantId) return;
    linesAdd([{ merchandiseId: variantId, quantity }]);
    // In a real app, this would redirect to checkout immediately
    alert('Redirecting to checkout...');
  };

  if (loading) {
    return (
      <div className="app-loader">
        <div className="app-loader__spinner" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="product-page__not-found">
        <h2>Product Not Found</h2>
        <Link to="/products" className="product-page__back-btn">Back to Shop</Link>
      </div>
    );
  }

  const hasOnlyDefaultVariant = options.length === 1 && options[0].name === 'Title' && options[0].values[0].value === 'Default Title';

  return (
    <main className="product-page">
      <div className="product-page__breadcrumb">
        <Link to="/">Home</Link>
        <span className="separator">/</span>
        <Link to="/products">Shop</Link>
        <span className="separator">/</span>
        <span className="current">{product.productType || 'Product'}</span>
        <span className="separator">/</span>
        <span className="current">{product.title}</span>
      </div>

      <div className="product-page__top-section">
        {/* Left: Gallery (Image + Vertical Thumbnails) */}
        <div className="product-page__gallery-layout">
          <div className="product-page__main-image-wrapper">
            <AnimatePresence mode="wait">
              <motion.img
                key={selectedImage}
                src={images[selectedImage]?.src}
                alt={product.title}
                className="product-page__main-image"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              />
            </AnimatePresence>
          </div>

          {images.length > 1 && (
            <div className="product-page__thumbnails-vertical">
              {images.map((img, index) => (
                <button
                  key={index}
                  className={`product-page__thumbnail-vertical ${index === selectedImage ? 'active' : ''}`}
                  onClick={() => setSelectedImage(index)}
                >
                  <img src={img.src} alt={`${product.title} thumbnail`} />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Details */}
        <div className="product-page__details-layout">
          <div className="product-page__badge">New</div>
          
          <h1 className="product-page__title-minimal">{product.title}</h1>
          
          <div className="product-page__reviews-mock">
            <div className="stars">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="#fbbf24" stroke="#fbbf24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="#fbbf24" stroke="#fbbf24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="#fbbf24" stroke="#fbbf24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="#fbbf24" stroke="#fbbf24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="#fbbf24" stroke="#fbbf24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
            </div>
            <span className="count">4.8/5 (286 Reviews)</span>
          </div>

          <div className="product-page__price-minimal">
            <span className="current-price">₹{currentVariant?.price?.amount || '—'}</span>
            {currentVariant?.compareAtPrice && (
              <span className="compare-price">₹{currentVariant.compareAtPrice.amount}</span>
            )}
          </div>

          <div className="product-page__options-grid">
            {/* Find Color Option */}
            {options.map(option => {
              const isColor = option.name.toLowerCase() === 'color' || option.name.toLowerCase() === 'colour';
              if (!isColor) return null;
              return (
                <div key={option.name} className="product-page__option-block">
                  <span className="option-label">Available Color</span>
                  <div className="color-swatches">
                    {option.values.map(val => (
                      <button
                        key={val.value}
                        className={`color-swatch ${selectedOptions[option.name] === val.value ? 'active' : ''}`}
                        onClick={() => handleOptionChange(option.name, val.value)}
                        style={{ backgroundColor: val.value.toLowerCase() }}
                        title={val.value}
                      />
                    ))}
                  </div>
                </div>
              );
            })}

            {/* Quantity */}
            <div className="product-page__option-block">
              <span className="option-label">Quantity</span>
              <div className="quantity-selector">
                <button onClick={() => handleQuantityChange(-1)}>-</button>
                <span>{quantity}</span>
                <button onClick={() => handleQuantityChange(1)}>+</button>
              </div>
            </div>

            {/* Find Size Option */}
            {options.map(option => {
              const isSize = option.name.toLowerCase() === 'size';
              if (!isSize && !hasOnlyDefaultVariant && option.name.toLowerCase() !== 'color' && option.name.toLowerCase() !== 'colour') {
                // Render other options as pills
                return (
                  <div key={option.name} className="product-page__option-block full-width">
                    <span className="option-label">Available {option.name}</span>
                    <div className="size-pills">
                      {option.values.map(val => (
                        <button
                          key={val.value}
                          className={`size-pill ${selectedOptions[option.name] === val.value ? 'active' : ''}`}
                          onClick={() => handleOptionChange(option.name, val.value)}
                        >
                          {val.value}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              }
              if (isSize) {
                return (
                  <div key={option.name} className="product-page__option-block full-width">
                    <span className="option-label">Available Size</span>
                    <div className="size-pills">
                      {option.values.map(val => (
                        <button
                          key={val.value}
                          className={`size-pill ${selectedOptions[option.name] === val.value ? 'active' : ''}`}
                          onClick={() => handleOptionChange(option.name, val.value)}
                        >
                          {val.value}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              }
              return null;
            })}
          </div>

          <div className="product-page__action-buttons">
            <button className="btn-buy-now" onClick={handleBuyNow} disabled={currentVariant?.availableForSale === false}>
              BUY IT NOW
            </button>
            <button className="btn-add-cart" onClick={handleAddToCart} disabled={addingToCart || currentVariant?.availableForSale === false}>
              {addingToCart ? 'ADDING...' : added ? 'ADDED ✓' : 'ADD TO CART'}
            </button>
          </div>

          <div className="product-page__meta">
            <p><strong>SKU:</strong> {currentVariant?.sku || 'N/A'}</p>
            <p><strong>Tags:</strong> {product.tags?.join(', ') || 'N/A'}</p>
            <p className="share-links">
              <strong>Share:</strong>
              <span className="social-icon">f</span>
              <span className="social-icon">t</span>
              <span className="social-icon">p</span>
            </p>
          </div>
        </div>
      </div>

      {/* Tabs Section */}
      <div className="product-page__tabs-container">
        <div className="product-page__tabs-header">
          <button className={activeTab === 'details' ? 'active' : ''} onClick={() => setActiveTab('details')}>Details</button>
          <button className={activeTab === 'reviews' ? 'active' : ''} onClick={() => setActiveTab('reviews')}>Reviews</button>
          <button className={activeTab === 'discussion' ? 'active' : ''} onClick={() => setActiveTab('discussion')}>Discussion</button>
        </div>
        
        <div className="product-page__tab-content">
          {activeTab === 'details' && (
            <div className="tab-details">
              <p>{product.description || 'No description available.'}</p>
            </div>
          )}
          {activeTab === 'reviews' && (
            <div className="tab-reviews">
              <div className="mock-review">
                <div className="mock-review-header">
                  <div className="mock-avatar">JS</div>
                  <div>
                    <strong>John Snow</strong> <span className="date">Yesterday</span>
                    <div className="stars">★★★★★</div>
                  </div>
                </div>
                <p>Nice fashion product. It wears very nicely on the body.</p>
              </div>
              <div className="mock-review">
                <div className="mock-review-header">
                  <div className="mock-avatar">TS</div>
                  <div>
                    <strong>Tony Stark</strong> <span className="date">2 days ago</span>
                    <div className="stars">★★★★★</div>
                  </div>
                </div>
                <p>Excellent product jacket.</p>
              </div>
            </div>
          )}
          {activeTab === 'discussion' && (
            <div className="tab-discussion">
              <p>No active discussions for this product yet.</p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

export default ProductPage;
