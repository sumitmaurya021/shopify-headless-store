import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '@shopify/hydrogen-react';
import { useShopify } from '../../ShopifyProvider';
import '../../assets/css/Header.css';

function Header({ setIsCartOpen }) {
  const { totalQuantity } = useCart();
  const { products } = useShopify();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Search State
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  
  const location = useLocation();
  const cartItemCount = totalQuantity || 0;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Click outside to close search
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!e.target.closest('.header__search-container')) {
        setIsSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Filter products for live search
  const searchResults = searchQuery.trim() === '' 
    ? [] 
    : products.filter(product => 
        product.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
        (product.productType && product.productType.toLowerCase().includes(searchQuery.toLowerCase()))
      ).slice(0, 5);

  return (
    <>
      <header className={`header ${scrolled ? 'header--scrolled' : ''}`}>
        <div className="header__container">
          {/* Logo */}
          <Link to="/" className="header__logo" id="header-logo">
            <span className="header__logo-icon">⚡</span>
            <span className="header__logo-text">DevStore</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="header__nav" id="header-nav-desktop">
            <Link to="/" className={`header__nav-link ${location.pathname === '/' ? 'header__nav-link--active' : ''}`}>
              Home
            </Link>
            <Link to="/products" className={`header__nav-link ${location.pathname === '/products' || location.pathname.startsWith('/product/') ? 'header__nav-link--active' : ''}`}>
              Products
            </Link>
            <Link to="/collections" className={`header__nav-link ${location.pathname === '/collections' ? 'header__nav-link--active' : ''}`}>
              Collections
            </Link>
            <Link to="/about" className={`header__nav-link ${location.pathname === '/about' ? 'header__nav-link--active' : ''}`}>
              About
            </Link>
          </nav>

          {/* Right Section: Search + Cart */}
          <div className="header__actions">
            
            {/* Search Container */}
            <div className="header__search-container">
              <button 
                className="header__search-btn" 
                id="header-search-btn" 
                aria-label="Search"
                onClick={() => {
                  setIsSearchOpen(!isSearchOpen);
                  if (!isSearchOpen) {
                    setTimeout(() => document.getElementById('header-search-input')?.focus(), 100);
                  }
                }}
              >
                {isSearchOpen ? (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                ) : (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  </svg>
                )}
              </button>

              {/* Search Dropdown */}
              {isSearchOpen && (
                <div className="header__search-dropdown">
                  <div className="header__search-input-wrapper">
                    <input 
                      id="header-search-input"
                      type="text" 
                      className="header__search-input"
                      placeholder="Search products, brands, or categories..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      autoComplete="off"
                    />
                  </div>
                  
                  {searchQuery.trim() !== '' && (
                    <div className="header__search-results">
                      {searchResults.length > 0 ? (
                        searchResults.map(product => (
                          <Link 
                            to={`/product/${encodeURIComponent(product.id)}`} 
                            key={product.id} 
                            className="header__search-result-item"
                            onClick={() => {
                              setIsSearchOpen(false);
                              setSearchQuery('');
                            }}
                          >
                            <img src={product.images[0]?.src} alt={product.title} className="header__search-result-image" />
                            <div className="header__search-result-info">
                              <h4 className="header__search-result-title">{product.title}</h4>
                              <span className="header__search-result-price">₹{product.variants[0]?.price.amount}</span>
                            </div>
                          </Link>
                        ))
                      ) : (
                        <div className="header__search-no-results">
                          No matches found for "{searchQuery}"
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Cart Button */}
            <button
              className="header__cart-btn"
              id="header-cart-btn"
              aria-label={`Cart with ${cartItemCount} items`}
              onClick={() => setIsCartOpen(true)}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 01-8 0" />
              </svg>
              {cartItemCount > 0 && (
                <span className="header__cart-badge">{cartItemCount}</span>
              )}
            </button>

            {/* Mobile Hamburger */}
            <button
              className={`header__hamburger ${mobileMenuOpen ? 'header__hamburger--open' : ''}`}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              id="header-hamburger-btn"
              aria-label="Toggle menu"
            >
              <span className="header__hamburger-line"></span>
              <span className="header__hamburger-line"></span>
              <span className="header__hamburger-line"></span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={`header__mobile-overlay ${mobileMenuOpen ? 'header__mobile-overlay--open' : ''}`}
        onClick={() => setMobileMenuOpen(false)}
      />

      {/* Mobile Menu Drawer */}
      <div className={`header__mobile-menu ${mobileMenuOpen ? 'header__mobile-menu--open' : ''}`} id="header-nav-mobile">
        <nav className="header__mobile-nav">
          <Link to="/" className={`header__mobile-link ${location.pathname === '/' ? 'header__mobile-link--active' : ''}`} onClick={() => setMobileMenuOpen(false)}>
            <span className="header__mobile-link-icon">🏠</span>
            Home
          </Link>
          <Link to="/products" className={`header__mobile-link ${location.pathname === '/products' || location.pathname.startsWith('/product/') ? 'header__mobile-link--active' : ''}`} onClick={() => setMobileMenuOpen(false)}>
            <span className="header__mobile-link-icon">🛍️</span>
            Products
          </Link>
          <Link to="/collections" className={`header__mobile-link ${location.pathname === '/collections' ? 'header__mobile-link--active' : ''}`} onClick={() => setMobileMenuOpen(false)}>
            <span className="header__mobile-link-icon">📦</span>
            Collections
          </Link>
          <Link to="/about" className={`header__mobile-link ${location.pathname === '/about' ? 'header__mobile-link--active' : ''}`} onClick={() => setMobileMenuOpen(false)}>
            <span className="header__mobile-link-icon">ℹ️</span>
            About
          </Link>
        </nav>

        <button
          className="header__mobile-cart"
          onClick={() => {
            setMobileMenuOpen(false);
            setIsCartOpen(true);
          }}
        >
          🛒 View Cart ({cartItemCount} Items)
        </button>
      </div>

      <div className="header__spacer" />
    </>
  );
}

export default Header;
