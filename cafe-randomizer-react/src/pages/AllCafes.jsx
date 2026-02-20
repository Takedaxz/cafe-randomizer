
import React, { useState, useMemo } from 'react';
import { publicCafes } from '../data/publicCafes';
import PublicCafeCard from '../components/PublicCafeCard';
import { AMENITIES_MAP } from '../utils/amenities';
import { Filter } from 'lucide-react';

const AllCafes = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [filterPanelOpen, setFilterPanelOpen] = useState(false);

    console.log('AllCafes Rendered. Filter Panel Open:', filterPanelOpen);

    const [filters, setFilters] = useState({
        ratings: [],
        amenities: [],
        openings: [] // 'open', '24h'
    });

    const handleFilterChange = (type, value) => {
        setFilters(prev => {
            const current = prev[type];
            const updated = current.includes(value)
                ? current.filter(v => v !== value)
                : [...current, value];
            return { ...prev, [type]: updated };
        });
    };

    const isCafeOpenNow = (openingHours) => {
        if (!openingHours) return false;
        const match = openingHours.match(/(\d{1,2}):(\d{2})\s*-\s*(\d{1,2}):(\d{2})/);
        if (!match) return false;
        const now = new Date();
        const nowMinutes = now.getHours() * 60 + now.getMinutes();
        const openMinutes = parseInt(match[1], 10) * 60 + parseInt(match[2], 10);
        const closeMinutes = parseInt(match[3], 10) * 60 + parseInt(match[4], 10);

        if (openMinutes < closeMinutes) {
            return nowMinutes >= openMinutes && nowMinutes < closeMinutes;
        } else {
            return nowMinutes >= openMinutes || nowMinutes < closeMinutes;
        }
    };

    const filteredCafes = useMemo(() => {
        return publicCafes.filter(cafe => {
            // Search
            const searchLower = searchTerm.toLowerCase();
            const matchesSearch = cafe.name.toLowerCase().includes(searchLower) ||
                (cafe.location && cafe.location.toLowerCase().includes(searchLower));

            if (!matchesSearch) return false;

            // Rating
            if (filters.ratings.length > 0 && !filters.ratings.includes(String(cafe.rating))) {
                return false;
            }

            // Amenities
            if (filters.amenities.length > 0) {
                const hasAllAmenities = filters.amenities.every(a => cafe.amenities && cafe.amenities.includes(a));
                if (!hasAllAmenities) return false;
            }

            // Opening
            if (filters.openings.length > 0) {
                let matchesOpening = false;
                if (filters.openings.includes('open') && isCafeOpenNow(cafe.openingHours)) matchesOpening = true;
                if (filters.openings.includes('24h') && cafe.openingHours && /00:00\s*-\s*24:00|24:00\s*-\s*00:00/.test(cafe.openingHours)) matchesOpening = true;

                if (!matchesOpening) return false;
            }

            return true;
        });
    }, [searchTerm, filters]);

    return (
        <div className="main-content">
            <div className="decorated-intro">
                <strong>Browse all Bangkok cafés curated by Café Randomizer.</strong><br />
                Add cafés to your personal list!
            </div>

            <section className="public-cafe-list-section">
                <div className="public-cafe-bar-center" style={{ display: 'flex', justifyContent: 'center', gap: '1rem', margin: '1rem 0' }}>
                    <input
                        type="text"
                        className="public-cafe-search"
                        placeholder="Search cafés..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        style={{ maxWidth: '400px', width: '100%', padding: '0.8em', borderRadius: '8px', border: '1px solid var(--border-color)' }}
                    />
                    <button
                        className="public-cafe-filter-hamburger"
                        onClick={() => {
                            console.log('Filter button clicked. Current state:', filterPanelOpen);
                            setFilterPanelOpen(!filterPanelOpen);
                        }}
                        style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '0 1em', cursor: 'pointer' }}
                    >
                        <Filter size={20} />
                    </button>
                </div>

                {filterPanelOpen && (
                    <div className="public-cafe-filter-panel" style={{ maxWidth: '400px', margin: '0 auto 1.5rem auto', padding: '1.2em', background: 'var(--card-bg)', borderRadius: '18px', boxShadow: '0 2px 12px rgba(0,0,0,0.07)' }}>
                        <div className="filter-group">
                            <div className="filter-label">Rating</div>
                            {[5, 4, 3, 2, 1].map(r => (
                                <label key={r} style={{ marginRight: '0.5em' }}>
                                    <input
                                        type="checkbox"
                                        checked={filters.ratings.includes(String(r))}
                                        onChange={() => handleFilterChange('ratings', String(r))}
                                    /> {r}★
                                </label>
                            ))}
                        </div>
                        <div className="filter-group">
                            <div className="filter-label">Opening Time</div>
                            <label style={{ marginRight: '0.5em' }}>
                                <input
                                    type="checkbox"
                                    checked={filters.openings.includes('open')}
                                    onChange={() => handleFilterChange('openings', 'open')}
                                /> Open Now
                            </label>
                            <label>
                                <input
                                    type="checkbox"
                                    checked={filters.openings.includes('24h')}
                                    onChange={() => handleFilterChange('openings', '24h')}
                                /> 24 Hours
                            </label>
                        </div>
                        <div className="filter-group">
                            <div className="filter-label">Amenities</div>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5em' }}>
                                {Object.entries(AMENITIES_MAP).map(([key, { label, icon }]) => (
                                    <label key={key} style={{ display: 'flex', alignItems: 'center', fontSize: '0.9em' }}>
                                        <input
                                            type="checkbox"
                                            checked={filters.amenities.includes(key)}
                                            onChange={() => handleFilterChange('amenities', key)}
                                        /> {icon} {label}
                                    </label>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                <div className="cafe-grid">
                    {filteredCafes.map(cafe => (
                        <PublicCafeCard key={cafe.id} cafe={cafe} />
                    ))}
                </div>
            </section>
        </div>
    );
};

export default AllCafes;
