import { useParams, Link, useNavigate } from 'react-router-dom';
import { categories, businesses } from '../data/businesses';
import './CategoryPage.css';

function CategoryPage() {
  const { categoryId } = useParams();
  const navigate = useNavigate();
  const category = categories.find((c) => c.id === categoryId);
  const items = businesses[categoryId] || [];

  if (!category) {
    return <div className="not-found">Категория не найдена</div>;
  }

  return (
    <div className="category-page">
      <div className="cat-header" style={{ background: `linear-gradient(135deg, ${category.color}dd, ${category.color})` }}>
        <button className="back-btn" onClick={() => navigate(-1)}>
          <svg width="10" height="18" viewBox="0 0 10 18" fill="none">
            <path d="M9 1L1 9L9 17" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <div className="cat-header-content">
          <span className="cat-emoji-large">{category.emoji}</span>
          <h1 className="cat-title">{category.name}</h1>
          <p className="cat-subtitle">Топ 5 в Краснодаре</p>
        </div>
      </div>

      <div className="business-list">
        {items.map((business, index) => (
          <Link
            to={`/category/${categoryId}/${business.id}`}
            key={business.id}
            className="business-card"
          >
            <div className="business-rank" style={{ background: category.color }}>
              {index + 1}
            </div>
            <div className="business-image-wrapper">
              <img
                src={business.image}
                alt={business.name}
                className="business-image"
                loading="lazy"
              />
            </div>
            <div className="business-info">
              <h3 className="business-name">{business.name}</h3>
              <div className="business-rating">
                <span className="star">★</span>
                <span className="rating-value">{business.rating}</span>
                <span className="reviews-count">({business.reviews})</span>
              </div>
              <p className="business-address">{business.address}</p>
              <div className="business-tags">
                {business.tags.map((tag) => (
                  <span key={tag} className="tag" style={{ color: category.color, background: `${category.color}15` }}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <svg className="card-arrow" width="8" height="14" viewBox="0 0 8 14" fill="none">
              <path d="M1 1L7 7L1 13" stroke="#C7C7CC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default CategoryPage;
