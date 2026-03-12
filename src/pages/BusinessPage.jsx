import { useParams, useNavigate } from 'react-router-dom';
import { categories, businesses } from '../data/businesses';
import './BusinessPage.css';

function BusinessPage() {
  const { categoryId, businessId } = useParams();
  const navigate = useNavigate();
  const category = categories.find((c) => c.id === categoryId);
  const items = businesses[categoryId] || [];
  const business = items.find((b) => b.id === Number(businessId));

  if (!business || !category) {
    return <div className="not-found">Не найдено</div>;
  }

  return (
    <div className="business-page">
      <div className="biz-hero">
        <img src={business.image} alt={business.name} className="biz-hero-image" />
        <div className="biz-hero-overlay" />
        <button className="biz-back-btn" onClick={() => navigate(-1)}>
          <svg width="10" height="18" viewBox="0 0 10 18" fill="none">
            <path d="M9 1L1 9L9 17" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <div className="biz-hero-content">
          <div className="biz-badge" style={{ background: category.color }}>#{items.indexOf(business) + 1} в {category.name}</div>
          <h1 className="biz-title">{business.name}</h1>
          <div className="biz-hero-rating">
            <span className="star">★</span>
            <span className="biz-rating-val">{business.rating}</span>
            <span className="biz-reviews">{business.reviews} отзывов</span>
          </div>
        </div>
      </div>

      <div className="biz-content">
        <div className="biz-section">
          <p className="biz-description">{business.description}</p>
        </div>

        <div className="biz-tags-section">
          {business.tags.map((tag) => (
            <span key={tag} className="biz-tag" style={{ color: category.color, background: `${category.color}15` }}>
              {tag}
            </span>
          ))}
        </div>

        <div className="biz-actions">
          <a href={`tel:${business.phone}`} className="biz-action-btn action-call">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/>
            </svg>
            <span>Позвонить</span>
          </a>
          <a href={business.website} target="_blank" rel="noopener noreferrer" className="biz-action-btn action-web">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/>
              <line x1="2" y1="12" x2="22" y2="12"/>
              <path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/>
            </svg>
            <span>Сайт</span>
          </a>
        </div>

        <div className="biz-details">
          <div className="biz-detail-row">
            <div className="biz-detail-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#8E8E93" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
            </div>
            <div className="biz-detail-content">
              <span className="biz-detail-label">Адрес</span>
              <span className="biz-detail-value">{business.address}</span>
            </div>
          </div>
          <div className="biz-detail-row">
            <div className="biz-detail-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#8E8E93" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/>
              </svg>
            </div>
            <div className="biz-detail-content">
              <span className="biz-detail-label">Телефон</span>
              <a href={`tel:${business.phone}`} className="biz-detail-value biz-phone">{business.phone}</a>
            </div>
          </div>
          <div className="biz-detail-row">
            <div className="biz-detail-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#8E8E93" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <line x1="2" y1="12" x2="22" y2="12"/>
                <path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/>
              </svg>
            </div>
            <div className="biz-detail-content">
              <span className="biz-detail-label">Сайт</span>
              <a href={business.website} target="_blank" rel="noopener noreferrer" className="biz-detail-value biz-link">{business.website}</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BusinessPage;
