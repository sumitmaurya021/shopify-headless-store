import React, { lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import '../../assets/css/Footer.css';

const ParticleField = lazy(() => import('../3D/ParticleField'));

function Footer() {
  return (
    <footer className="footer">
      {/* 3D Particle Background */}
      <Suspense fallback={null}>
        <ParticleField count={500} className="footer__particles" />
      </Suspense>

      <div className="footer__container">
        <div className="footer__top">
          <div className="footer__brand">
            <Link to="/" className="footer__logo">
              <span className="footer__logo-icon">⚡</span>
              <span className="footer__logo-text">DevStore</span>
            </Link>
            <p className="footer__brand-desc">
              Your premium destination for modern lifestyle products. High quality, curated specifically for you.
            </p>
            <div className="footer__socials">
              <a href="#" className="footer__social-link" aria-label="Twitter">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
              </a>
              <a href="#" className="footer__social-link" aria-label="Instagram">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
              <a href="#" className="footer__social-link" aria-label="Facebook">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
              </a>
            </div>
          </div>

          <div className="footer__links-group">
            <h4 className="footer__links-title">Shop</h4>
            <nav className="footer__links">
              <Link to="/products" className="footer__link">All Products</Link>
              <Link to="/collections" className="footer__link">Collections</Link>
              <Link to="/products" className="footer__link">New Arrivals</Link>
              <Link to="/products" className="footer__link">Trending</Link>
            </nav>
          </div>

          <div className="footer__links-group">
            <h4 className="footer__links-title">Support</h4>
            <nav className="footer__links">
              <Link to="#" className="footer__link">FAQ</Link>
              <Link to="#" className="footer__link">Shipping & Returns</Link>
              <Link to="#" className="footer__link">Contact Us</Link>
              <Link to="#" className="footer__link">Track Order</Link>
            </nav>
          </div>

          <div className="footer__links-group">
            <h4 className="footer__links-title">Company</h4>
            <nav className="footer__links">
              <Link to="#" className="footer__link">About Us</Link>
              <Link to="#" className="footer__link">Careers</Link>
              <Link to="#" className="footer__link">Terms of Service</Link>
              <Link to="#" className="footer__link">Privacy Policy</Link>
            </nav>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copyright">
            &copy; {new Date().getFullYear()} DevStore. All rights reserved.
          </p>
          <div className="footer__payment-methods">
            <span className="footer__payment-icon">💳</span>
            <span className="footer__payment-icon">💵</span>
            <span className="footer__payment-icon">🏦</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
