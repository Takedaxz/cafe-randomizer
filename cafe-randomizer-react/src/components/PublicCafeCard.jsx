
import React from 'react';
import { MapPin, Plus } from 'lucide-react';
import { AMENITIES_MAP } from '../utils/amenities';
import { useCafe } from '../context/CafeContext';

const PublicCafeCard = ({ cafe }) => {
    const { addCafe } = useCafe();

    const handleAdd = () => {
        // Create a new cafe object without ID (let context generate it)
        const { id, image, ...cafeData } = cafe;
        addCafe(cafeData);
        alert('Café added to your list!');
    };

    const isUrl = (t) => /^https?:\/\//i.test(t);
    const locationUrl = isUrl(cafe.location)
        ? cafe.location
        : `https://maps.google.com/?q=${encodeURIComponent(cafe.location)}`;

    return (
        <div className="cafe-card">
            {cafe.image && (
                <div className="cafe-card-img-wrap" style={{ width: '100%', height: '150px', overflow: 'hidden', borderRadius: '8px 8px 0 0', marginBottom: '0.5rem' }}>
                    <img src={cafe.image} alt={cafe.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
            )}
            <div className="cafe-header">
                <h3 className="cafe-name">{cafe.name}</h3>
            </div>

            <div className="cafe-details">
                {cafe.openingHours && (
                    <div className='cafe-opening-hours' style={{ fontSize: '0.9em', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>
                        <span>Open: </span> {cafe.openingHours}
                    </div>
                )}

                {/* Rating */}
                <div className="cafe-rating-display" style={{ color: 'var(--primary-color)', marginBottom: '0.5rem' }}>
                    {[...Array(5)].map((_, i) => (
                        <span key={i} style={{ opacity: i < cafe.rating ? 1 : 0.3 }}>★</span>
                    ))}
                </div>

                {/* Filters/Amenities */}
                <div className="cafe-amenities-list" style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', marginBottom: '1rem' }}>
                    {cafe.amenities && cafe.amenities.map(key => {
                        const amenity = AMENITIES_MAP[key];
                        if (!amenity) return null;
                        return (
                            <span key={key} title={amenity.label} style={{ display: 'flex', alignItems: 'center', padding: '2px 6px', background: 'var(--bg-secondary)', borderRadius: '12px', fontSize: '0.85em' }}>
                                {amenity.icon}
                            </span>
                        );
                    })}
                </div>

                <div className="card-footer" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
                    <a
                        href={locationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cafe-location-link"
                        style={{ display: 'flex', alignItems: 'center', gap: '4px', textDecoration: 'none', color: 'var(--link-color)' }}
                    >
                        <MapPin size={14} />
                        Directions
                    </a>

                    <button
                        className="secondary-btn"
                        onClick={handleAdd}
                        style={{ padding: '0.4em 0.8em', fontSize: '0.9em', display: 'flex', alignItems: 'center', gap: '4px' }}
                    >
                        <Plus size={14} /> Add
                    </button>
                </div>
            </div>
        </div>
    );
};

export default PublicCafeCard;
