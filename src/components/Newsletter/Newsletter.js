import React, { useState } from 'react';
import '../../assets/css/Newsletter.css';

function Newsletter() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <section className="newsletter-section">
      <div className="newsletter__container">
        <div className="newsletter__content">
          <h2 className="newsletter__title">Join Our Newsletter</h2>
          <p className="newsletter__subtitle">
            Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.
          </p>
        </div>
        
        <form className="newsletter__form" onSubmit={handleSubmit}>
          <input
            type="email"
            className="newsletter__input"
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button type="submit" className={`newsletter__btn ${subscribed ? 'newsletter__btn--success' : ''}`}>
            {subscribed ? 'Subscribed!' : 'Subscribe'}
          </button>
        </form>
      </div>
    </section>
  );
}

export default Newsletter;
