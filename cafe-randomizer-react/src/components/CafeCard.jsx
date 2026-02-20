
import React from 'react';
import { Star, Eye, EyeOff, Trash2, Edit, MapPin } from 'lucide-react';
import { useCafe } from '../context/CafeContext';
import { AMENITIES_MAP } from '../utils/amenities';
import { toMapUrl } from '../utils/cafeUtils';

const CafeCard = ({ cafe, onEdit }) => {
  const { toggleFavorite, toggleExcluded, deleteCafe } = useCafe();

  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete ${cafe.name}?`)) {
      deleteCafe(cafe.id);
    }
  };

  return (
    <div className={`cafe-card ${cafe.isExcluded ? 'excluded' : ''}`}>
      <div className="cafe-header">
        <h3 className="cafe-name">
          {cafe.name}
          {cafe.isExcluded && <span style={{ fontSize: '0.8em', color: 'var(--text-tertiary)', fontWeight: 'normal' }}> (Hidden)</span>}
        </h3>
        <div className="cafe-actions">
          <button
            className={`action-btn ${cafe.isFavorite ? 'favorite' : ''}`}
            onClick={() => toggleFavorite(cafe.id)}
            title={cafe.isFavorite ? "Unmark Favorite" : "Mark Favorite"}
            aria-label={cafe.isFavorite ? "Unmark Favorite" : "Mark Favorite"}
          >
            <Star size={18} fill={cafe.isFavorite ? "currentColor" : "none"} />
          </button>
          <button
            className="action-btn"
            onClick={() => toggleExcluded(cafe.id)}
            title={cafe.isExcluded ? "Include in Shuffle" : "Exclude from Shuffle"}
            aria-label={cafe.isExcluded ? "Include in Shuffle" : "Exclude from Shuffle"}
          >
            {cafe.isExcluded ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
          <button
            className="action-btn"
            onClick={() => onEdit && onEdit(cafe)}
            title="Edit"
            aria-label="Edit"
          >
            <Edit size={18} />
          </button>
          <button
            className="action-btn delete-btn"
            onClick={handleDelete}
            title="Delete"
            aria-label="Delete"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>

      <div className="cafe-details">
        {/* Rating */}
        <div className="cafe-rating-display" style={{ color: 'var(--primary-color)', marginBottom: '0.5rem' }}>
          {[...Array(5)].map((_, i) => (
            <span key={i} style={{ opacity: i < cafe.rating ? 1 : 0.3 }}>★</span>
          ))}
        </div>

        {/* Location Link */}
        <a
          href={toMapUrl(cafe.location)}
          target="_blank"
          rel="noopener noreferrer"
          className="cafe-location-link"
          style={{ display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '0.5rem', textDecoration: 'none', color: 'var(--link-color)' }}
        >
          <MapPin size={14} />
          Location
        </a>

        {/* Notes */}
        {cafe.notes && <p className="cafe-notes" style={{ fontSize: '0.9em', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>{cafe.notes}</p>}

        {/* Amenities */}
        <div className="cafe-amenities-list" style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', marginTop: '0.5rem' }}>
          {cafe.amenities && cafe.amenities.map(key => {
            const amenity = AMENITIES_MAP[key];
            if (!amenity) return null;
            return (
              <span key={key} title={amenity.label} style={{ display: 'flex', alignItems: 'center', padding: '2px 6px', background: 'var(--bg-secondary)', borderRadius: '12px', fontSize: '0.85em' }}>
                {amenity.icon}
                <span style={{ marginLeft: '4px' }}>{amenity.label}</span>
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default CafeCard;
