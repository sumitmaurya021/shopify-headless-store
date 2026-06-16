import React from 'react';
import '../../assets/css/Features.css';

function Features() {
  const featuresData = [
    {
      id: 1,
      icon: '🚀',
      title: 'Fast Delivery',
      description: 'Get your orders delivered quickly at your doorstep'
    },
    {
      id: 2,
      icon: '💎',
      title: 'Premium Quality',
      description: 'Only the best products make it to our collection'
    },
    {
      id: 3,
      icon: '🔒',
      title: 'Secure Payment',
      description: 'Your transactions are safe and fully encrypted'
    }
  ];

  return (
    <section className="features-section">
      <div className="features__grid">
        {featuresData.map((feature) => (
          <div key={feature.id} className="feature-card">
            <span className="feature-card__icon">{feature.icon}</span>
            <h3 className="feature-card__title">{feature.title}</h3>
            <p className="feature-card__desc">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Features;
