import React from 'react';
import '../../assets/css/Testimonials.css';

const testimonialsData = [
  {
    id: 1,
    name: 'Sarah Johnson',
    role: 'Verified Buyer',
    avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d',
    content: 'The quality of the products is unmatched. I received my order the next day, and everything was perfectly packaged. Highly recommended!',
    rating: 5
  },
  {
    id: 2,
    name: 'Michael Chen',
    role: 'Tech Enthusiast',
    avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026024d',
    content: 'I\'ve shopped at many headless stores, but the user experience here is incredibly smooth. The checkout process was a breeze.',
    rating: 5
  },
  {
    id: 3,
    name: 'Emma Williams',
    role: 'Regular Customer',
    avatar: 'https://i.pravatar.cc/150?u=a04258114e29026702d',
    content: 'Fantastic customer support! Had an issue with my sizing and they resolved it within minutes. Will definitely be coming back.',
    rating: 5
  }
];

function Testimonials() {
  const renderStars = (rating) => {
    return Array.from({ length: 5 }).map((_, index) => (
      <span key={index} className={`testimonial-card__star ${index < rating ? 'testimonial-card__star--filled' : ''}`}>
        ★
      </span>
    ));
  };

  return (
    <section className="testimonials-section">
      <div className="testimonials__header">
        <h2 className="testimonials__title">What Our <span className="testimonials__title-accent">Customers</span> Say</h2>
        <p className="testimonials__subtitle">Don't just take our word for it</p>
      </div>

      <div className="testimonials__grid">
        {testimonialsData.map(testimonial => (
          <div key={testimonial.id} className="testimonial-card">
            <div className="testimonial-card__stars">
              {renderStars(testimonial.rating)}
            </div>
            <p className="testimonial-card__content">"{testimonial.content}"</p>
            <div className="testimonial-card__author">
              <img src={testimonial.avatar} alt={testimonial.name} className="testimonial-card__avatar" />
              <div className="testimonial-card__author-info">
                <h4 className="testimonial-card__name">{testimonial.name}</h4>
                <span className="testimonial-card__role">{testimonial.role}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;
