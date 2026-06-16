import React, { useState, useEffect, lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import '../../assets/css/HeroBanner.css';

const FloatingShapes = lazy(() => import('../3D/FloatingShapes'));

const slides = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2000&auto=format&fit=crop',
    badge: '✨ Welcome to DevStore',
    title: 'Your One Stop Premium Store',
    subtitle: 'Discover handpicked products curated just for you. Quality meets affordability.',
    cta: 'Shop Now',
    link: '/products'
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2000&auto=format&fit=crop',
    badge: '🔥 New Arrivals',
    title: 'Elevate Your Everyday Style',
    subtitle: 'Explore our latest collection designed for the modern lifestyle.',
    cta: 'View Collection',
    link: '/collections'
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?q=80&w=2000&auto=format&fit=crop',
    badge: '🎉 Special Offer',
    title: 'Massive Discounts Inside',
    subtitle: 'Get up to 50% off on premium selected items. Limited time only.',
    cta: 'Grab the Deal',
    link: '/products'
  }
];

function HeroBanner() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <section className="hero-slider">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`hero-slider__slide ${index === currentSlide ? 'hero-slider__slide--active' : ''}`}
          style={{ backgroundImage: `url(${slide.image})` }}
        >
          <div className="hero-slider__overlay"></div>

          {/* 3D Floating Shapes behind text */}
          <Suspense fallback={null}>
            <FloatingShapes className="hero-slider__3d-canvas" />
          </Suspense>

          <div className="hero-slider__content-wrapper">
            <div className="hero-slider__content">
              <div className="hero-slider__badge">{slide.badge}</div>
              <h1 className="hero-slider__title">{slide.title}</h1>
              <p className="hero-slider__subtitle">{slide.subtitle}</p>
              <div className="hero-slider__actions">
                <Link to={slide.link} className="hero-slider__btn hero-slider__btn--primary">
                  {slide.cta}
                </Link>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Dots */}
      <div className="hero-slider__dots">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`hero-slider__dot ${index === currentSlide ? 'hero-slider__dot--active' : ''}`}
            onClick={() => goToSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}

export default HeroBanner;
