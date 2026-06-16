import React from 'react';
import { Link } from 'react-router-dom';
import '../../assets/css/Categories.css';

const categoryData = [
  {
    id: 'c1',
    title: 'Men\'s Fashion',
    image: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?q=80&w=600&auto=format&fit=crop',
    link: '/collections'
  },
  {
    id: 'c2',
    title: 'Women\'s Collection',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=600&auto=format&fit=crop',
    link: '/collections'
  },
  {
    id: 'c3',
    title: 'Accessories',
    image: 'https://images.unsplash.com/photo-1509319117193-57bab727e09d?q=80&w=600&auto=format&fit=crop',
    link: '/collections'
  }
];

function Categories() {
  return (
    <section className="categories-section">
      <div className="categories__header">
        <h2 className="categories__title">Shop by <span className="categories__title-accent">Category</span></h2>
      </div>

      <div className="categories__grid">
        {categoryData.map(category => (
          <Link to={category.link} key={category.id} className="category-card">
            <div className="category-card__image-wrapper">
              <img src={category.image} alt={category.title} className="category-card__image" />
              <div className="category-card__overlay"></div>
            </div>
            <div className="category-card__content">
              <h3 className="category-card__title">{category.title}</h3>
              <span className="category-card__link-text">Explore →</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default Categories;
