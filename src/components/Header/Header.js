import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useShopify } from '../../ShopifyProvider';
import '../../assets/css/Header.css';

function Header() {
  const { cart } = useShopify();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const cartItemCount = cart?.lineItems?.length || 0;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on window resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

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
            {/* Search Icon */}
            <button className="header__action-btn" id="header-search-btn" aria-label="Search">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </button>

            {/* Cart Button */}
            {cart && (
              <a
                href={cart.webUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="header__cart-btn"
                id="header-cart-btn"
                aria-label={`Cart with ${cartItemCount} items`}
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <path d="M16 10a4 4 0 01-8 0" />
                </svg>
                {cartItemCount > 0 && (
                  <span className="header__cart-badge">{cartItemCount}</span>
                )}
              </a>
            )}

            {/* Mobile Hamburger */}
            <button
              className={`header__hamburger ${mobileMenuOpen ? 'header__hamburger--open' : ''}`}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              id="header-hamburger-btn"
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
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

        {/* Mobile Cart Button */}
        {cart && (
          <a
            href={cart.webUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="header__mobile-cart"
            onClick={() => setMobileMenuOpen(false)}
          >
            🛒 Checkout ({cartItemCount} Items)
          </a>
        )}
      </div>

      {/* Spacer to prevent content from going behind the fixed header */}
      <div className="header__spacer" />
    </>
  );
}

export default Header;
