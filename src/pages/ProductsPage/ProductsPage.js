import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useShopify } from '../../ShopifyProvider';
import ProductCard from '../../components/ProductCard/ProductCard';
import ProductSkeleton from '../../components/Skeleton/ProductSkeleton';
import '../../assets/css/ProductsPage.css';

function ProductsPage() {
  const { products, loading } = useShopify();

  // Filters State
  const [selectedType, setSelectedType] = useState('All');
  const [selectedVendor, setSelectedVendor] = useState('All');
  const [maxPrice, setMaxPrice] = useState(100000);

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 9;

  // Scroll to top when page changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  // Derived data for filters
  const uniqueTypes = useMemo(() => {
    if (!products) return [];
    return ['All', ...new Set(products.map(p => p.productType).filter(Boolean))];
  }, [products]);

  const uniqueVendors = useMemo(() => {
    if (!products) return [];
    return ['All', ...new Set(products.map(p => p.vendor).filter(Boolean))];
  }, [products]);

  const highestPriceInStore = useMemo(() => {
    if (!products || products.length === 0) return 100000;
    const prices = products.map(p => parseFloat(p.variants[0]?.price.amount || 0));
    return Math.max(...prices);
  }, [products]);

  // Update maxPrice when products load
  useEffect(() => {
    if (highestPriceInStore > 0 && highestPriceInStore !== 100000) {
      setMaxPrice(Math.ceil(highestPriceInStore));
    }
  }, [highestPriceInStore]);

  // Filtered Products
  const filteredProducts = useMemo(() => {
    if (!products) return [];
    return products.filter(product => {
      if (selectedType !== 'All' && product.productType !== selectedType) return false;
      if (selectedVendor !== 'All' && product.vendor !== selectedVendor) return false;
      const price = parseFloat(product.variants[0]?.price.amount || 0);
      if (price > maxPrice) return false;
      return true;
    });
  }, [products, selectedType, selectedVendor, maxPrice]);

  // Reset pagination if filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedType, selectedVendor, maxPrice]);

  // Paginated Products
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const clearFilters = () => {
    setSelectedType('All');
    setSelectedVendor('All');
    setMaxPrice(Math.ceil(highestPriceInStore));
  };

  return (
    <main className="products-page">
      <section className="products-page__content">
        {/* Sidebar Filters */}
        <motion.aside 
          className="products-page__sidebar"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="products-page__filter-group">
            <h3 className="products-page__filter-title">✨ Category</h3>
            <div className="products-page__pills">
              {uniqueTypes.map(type => (
                <label 
                  key={`type-${type}`} 
                  className={`products-page__pill-label ${selectedType === type ? 'products-page__pill-label--active' : ''}`}
                >
                  <input
                    type="radio"
                    name="productType"
                    value={type}
                    checked={selectedType === type}
                    onChange={() => setSelectedType(type)}
                  />
                  {type}
                </label>
              ))}
            </div>
          </div>

          <div className="products-page__filter-group">
            <h3 className="products-page__filter-title">🏷️ Brands</h3>
            <div>
              {uniqueVendors.map(vendor => (
                <label key={`vendor-${vendor}`} className="products-page__checkbox-label">
                  <input
                    type="radio"
                    name="productVendor"
                    value={vendor}
                    checked={selectedVendor === vendor}
                    onChange={() => setSelectedVendor(vendor)}
                  />
                  {vendor}
                </label>
              ))}
            </div>
          </div>

          <div className="products-page__filter-group">
            <h3 className="products-page__filter-title">💎 Max Price</h3>
            <div className="products-page__price-wrapper">
              <input
                type="range"
                min="0"
                max={Math.ceil(highestPriceInStore)}
                step="100"
                value={maxPrice}
                onChange={(e) => setMaxPrice(parseInt(e.target.value))}
                className="products-page__price-range"
              />
              <div className="products-page__price-display">
                <span>₹0</span>
                <span className="products-page__price-value">₹{maxPrice}</span>
              </div>
            </div>
          </div>

          <button onClick={clearFilters} className="products-page__clear-btn">
            Reset Filters
          </button>
        </motion.aside>

        {/* Main Grid Area */}
        <div className="products-page__main">
          <div className="products-page__results-header">
            <h2 style={{ fontSize: '1.5rem', fontWeight: 800 }}>Products</h2>
            {!loading && (
              <span className="products-page__results-count">
                Showing {Math.min(filteredProducts.length, indexOfFirstProduct + 1)}-{Math.min(indexOfLastProduct, filteredProducts.length)} of {filteredProducts.length}
              </span>
            )}
          </div>

          <motion.div layout className="products-page__grid">
            <AnimatePresence mode="popLayout">
              {loading ? (
                // Skeletons
                Array.from({ length: 9 }).map((_, index) => (
                  <motion.div
                    key={`skeleton-${index}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <ProductSkeleton />
                  </motion.div>
                ))
              ) : currentProducts.length > 0 ? (
                // Actual Products with Framer Motion Layout animations
                currentProducts.map((product, index) => (
                  <motion.div
                    layout
                    key={product.id}
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                    transition={{ 
                      duration: 0.4, 
                      ease: [0.16, 1, 0.3, 1],
                      delay: index * 0.05 // Stagger effect
                    }}
                  >
                    <ProductCard product={product} />
                  </motion.div>
                ))
              ) : (
                // Empty state
                <motion.div 
                  className="products-page__empty" 
                  style={{ gridColumn: '1 / -1' }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div className="products-page__empty-icon">🔍</div>
                  <h3>No matches found</h3>
                  <p>Try adjusting your filters or price range to discover more products.</p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Pagination Controls */}
          {!loading && totalPages > 1 && (
            <div className="products-page__pagination">
              <button 
                className="products-page__page-btn"
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
              >
                ←
              </button>
              
              {Array.from({ length: totalPages }).map((_, index) => {
                const pageNum = index + 1;
                return (
                  <button
                    key={pageNum}
                    className={`products-page__page-btn ${currentPage === pageNum ? 'products-page__page-btn--active' : ''}`}
                    onClick={() => handlePageChange(pageNum)}
                  >
                    {pageNum}
                  </button>
                );
              })}

              <button 
                className="products-page__page-btn"
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
              >
                →
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

export default ProductsPage;
