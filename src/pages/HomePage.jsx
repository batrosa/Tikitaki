import { Link } from 'react-router-dom';
import { categories } from '../data/businesses';
import './HomePage.css';

function HomePage() {
  return (
    <div className="home-page">
      <div className="home-header">
        <div className="home-header-top">
          <span className="home-location">Краснодар</span>
        </div>
        <h1 className="home-title">Лучшие места</h1>
        <p className="home-subtitle">Топ-5 бизнесов в каждой категории по отзывам и качеству</p>
      </div>

      <div className="categories-grid">
        {categories.map((category) => (
          <Link
            to={`/category/${category.id}`}
            key={category.id}
            className="category-card"
            style={{ '--card-color': category.color }}
          >
            <div className="category-icon-wrapper" style={{ background: category.color }}>
              <span className="category-emoji">{category.emoji}</span>
            </div>
            <div className="category-info">
              <h3 className="category-name">{category.name}</h3>
              <span className="category-count">Топ 5</span>
            </div>
            <svg className="category-arrow" width="8" height="14" viewBox="0 0 8 14" fill="none">
              <path d="M1 1L7 7L1 13" stroke="#C7C7CC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
        ))}
      </div>

      <div className="home-footer">
        <p>Данные основаны на отзывах и рейтингах</p>
        <p>Краснодар, 2025</p>
      </div>
    </div>
  );
}

export default HomePage;
