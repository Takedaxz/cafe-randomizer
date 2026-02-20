
import React, { useState } from 'react';
import { useCafe } from '../context/CafeContext';
import CafeList from '../components/CafeList';
import CafeFormModal from '../components/CafeFormModal';
import { AMENITIES_MAP } from '../utils/amenities';
import { MapPin, Star } from 'lucide-react';

const Randomizer = () => {
    const { cafes, addToHistory } = useCafe();
    const [result, setResult] = useState(null);
    const [isShuffling, setIsShuffling] = useState(false);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingCafe, setEditingCafe] = useState(null);

    const handleShuffle = () => {
        const eligibleCafes = cafes.filter(c => !c.isExcluded);

        if (eligibleCafes.length === 0) {
            alert("No available cafés to shuffle! Please add some cafés or unhide them.");
            return;
        }

        setIsShuffling(true);
        setResult(null);

        // Animation simulation
        let counter = 0;
        const interval = setInterval(() => {
            counter++;
            // Show random cafe name flickering
            const randomPreview = eligibleCafes[Math.floor(Math.random() * eligibleCafes.length)];
            // In a real implementation we might update a preview state

            if (counter > 10) {
                clearInterval(interval);
                finalizeShuffle(eligibleCafes);
            }
        }, 100);
    };

    const finalizeShuffle = (eligibleCafes) => {
        // Weighted random selection
        const pool = [];
        eligibleCafes.forEach(cafe => {
            pool.push(cafe.id);
            if (cafe.isFavorite) {
                pool.push(cafe.id); // Add again for higher weight
            }
        });

        const randomId = pool[Math.floor(Math.random() * pool.length)];
        const selectedCafe = eligibleCafes.find(c => c.id === randomId);

        setResult(selectedCafe);
        setIsShuffling(false);
        addToHistory(selectedCafe.id);
    };

    const openAddModal = () => {
        setEditingCafe(null);
        setIsFormOpen(true);
    };

    const openEditModal = (cafe) => {
        setEditingCafe(cafe);
        setIsFormOpen(true);
    };

    return (
        <div className="main-content">
            {/* Shuffle Section */}
            <section className="shuffle-section">
                <div className="shuffle-btn-container">
                    <button
                        className="shuffle-btn primary-btn"
                        onClick={handleShuffle}
                        disabled={isShuffling}
                    >
                        <span className="shuffle-icon">{isShuffling ? '🎲...' : '🎲'}</span>
                        <span className="shuffle-text">{isShuffling ? 'Shuffling...' : 'Shuffle'}</span>
                    </button>
                </div>

                {result && (
                    <div className="result-display fade-in">
                        <h3>How about...</h3>
                        <div className="cafe-card result-card">
                            <div className="cafe-header">
                                <h2 className="cafe-name" style={{ fontSize: '1.5rem' }}>{result.name}</h2>
                            </div>
                            <div className="cafe-details">
                                <div className="cafe-rating-display" style={{ color: 'var(--primary-color)' }}>
                                    {[...Array(5)].map((_, i) => (
                                        <span key={i} style={{ opacity: i < result.rating ? 1 : 0.3 }}>★</span>
                                    ))}
                                </div>
                                <a
                                    href={result.location}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="cafe-location-link"
                                    style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.5rem' }}
                                >
                                    <MapPin size={16} /> Open in Maps
                                </a>
                                {result.notes && <p className="cafe-notes" style={{ marginTop: '0.5rem' }}>"{result.notes}"</p>}
                                <div className="cafe-amenities-list" style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                                    {result.amenities && result.amenities.map(key => {
                                        const am = AMENITIES_MAP[key];
                                        return am ? <span key={key} className="amenity-pill">{am.icon} {am.label}</span> : null;
                                    })}
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </section>

            {/* Cafe List Section */}
            <section className="cafe-list-section">
                <div className="list-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <h2>My Cafés</h2>
                    <button className="add-cafe-btn secondary-btn" onClick={openAddModal}>+ Add Café</button>
                </div>
                <CafeList onEditCafe={openEditModal} />
            </section>

            <CafeFormModal
                isOpen={isFormOpen}
                onClose={() => setIsFormOpen(false)}
                cafeToEdit={editingCafe}
            />
        </div>
    );
};

export default Randomizer;
