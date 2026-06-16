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
    },
    {
      id: 4,
      icon: '⭐',
      title: '24/7 Support',
      description: 'Our team is here to help you anytime, anywhere'
    }
  ];

  return (
    <section className="features">
      <div className="features__header">
        <div className="features__subtitle">WHY CHOOSE US</div>
        <h2 className="features__title">Premium Experience</h2>
      </div>
      <div className="features__grid">
        {featuresData.map((feature) => (
          <div key={feature.id} className="features__card">
            <span className="features__card-icon">{feature.icon}</span>
            <h3 className="features__card-title">{feature.title}</h3>
            <p className="features__card-desc">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Features;
