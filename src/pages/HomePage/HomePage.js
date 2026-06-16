import React from 'react';
import HeroBanner from '../../components/HeroBanner/HeroBanner';
import Features from '../../components/Features/Features';
import FeaturedProducts from '../../components/FeaturedProducts/FeaturedProducts';
import Categories from '../../components/Categories/Categories';
import Testimonials from '../../components/Testimonials/Testimonials';
import Newsletter from '../../components/Newsletter/Newsletter';
import Footer from '../../components/Footer/Footer';
import RevealSection from '../../components/RevealSection/RevealSection';
import '../../assets/css/HomePage.css';

function HomePage() {
  return (
    <div className="home-page-container">
      <HeroBanner />
      <main className="home">
        <RevealSection>
          <Features />
        </RevealSection>
        <RevealSection>
          <FeaturedProducts />
        </RevealSection>
        <RevealSection>
          <Categories />
        </RevealSection>
        <RevealSection>
          <Testimonials />
        </RevealSection>
        <RevealSection>
          <Newsletter />
        </RevealSection>
      </main>
      <Footer />
    </div>
  );
}

export default HomePage;
