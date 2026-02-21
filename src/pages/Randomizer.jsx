
import React, { useState } from 'react';
import { useCafe } from '../context/CafeContext';
import { useToast } from '../components/Toast';
import CafeList from '../components/CafeList';
import CafeFormModal from '../components/CafeFormModal';
import { AMENITIES_MAP } from '../utils/amenities';
import { MapPin, Clock, Coffee, Shuffle } from 'lucide-react';
import { isCafeOpenNow, toMapUrl } from '../utils/cafeUtils';

const Randomizer = () => {
    const { cafes, addToHistory, updateLastVisited } = useCafe();
    const { addToast } = useToast();
    const [result, setResult] = useState(null);
    const [isShuffling, setIsShuffling] = useState(false);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingCafe, setEditingCafe] = useState(null);

    const handleShuffle = () => {
        const eligibleCafes = cafes.filter(c => !c.isExcluded && isCafeOpenNow(c.openingHours));

        if (eligibleCafes.length === 0) {
            addToast('No open cafés available to shuffle. Please add cafés, unhide them, or check opening hours.', 'error');
            return;
        }

        setIsShuffling(true);
        setResult(null);

        // Animation simulation
        let counter = 0;
        const interval = setInterval(() => {
            counter++;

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
        updateLastVisited(selectedCafe.id);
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
        <div className="w-full max-w-[1200px] mx-auto px-6 sm:px-8 py-12 relative min-h-[80vh]">
            {/* Background glowing orb for ambient light */}
            <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[400px] h-[400px] bg-primary-500/10 rounded-full blur-[120px] pointer-events-none z-0"></div>

            {/* Shuffle Section */}
            <section className="text-center relative z-10 mb-20 animate-slideInUp">
                <div className="mt-8 mb-12">
                    <button
                        className="flex items-center justify-center gap-4 mx-auto bg-primary-500 text-white font-extrabold text-xl sm:text-2xl py-5 px-14 rounded-full shadow-glow animate-pulseGlow transition-all duration-300 hover:scale-105 hover:bg-primary-600 disabled:opacity-70 disabled:hover:scale-100 disabled:cursor-not-allowed no-underline border-none outline-none group"
                        onClick={handleShuffle}
                        disabled={isShuffling}
                    >
                        {isShuffling ? (
                            <Shuffle size={28} className="animate-spin" />
                        ) : (
                            <Coffee size={28} className="transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110" />
                        )}
                        <span className="tracking-widest uppercase">{isShuffling ? 'Brewing...' : 'Shuffle'}</span>
                    </button>
                </div>

                {result && (
                    <div className="max-w-[600px] mx-auto animate-slideInUp mt-10">
                        <h3 className="text-primary-600 dark:text-primary-400 mb-6 font-bold text-2xl drop-shadow-sm">How about this spot?</h3>
                        <div className="bg-card border border-border rounded-3xl p-8 md:p-10 shadow-soft-xl text-left relative overflow-hidden group hover:shadow-2xl transition-all duration-300">
                            {/* Decorative accent removed */}

                            <div className="mb-6 flex justify-between items-start gap-4">
                                <h2 className="text-3xl font-bold text-text-primary m-0 leading-tight tracking-tight break-words">{result.name}</h2>
                            </div>
                            <div className="flex flex-col gap-5">
                                <div className="flex flex-wrap items-center gap-4">
                                    <div className="flex gap-[3px] text-warning-500 text-xl filter drop-shadow-sm">
                                        {[...Array(5)].map((_, i) => (
                                            <span key={i} className={i < result.rating ? 'opacity-100 text-warning-500' : 'opacity-20 text-text-muted'}>★</span>
                                        ))}
                                    </div>
                                    <span className={`text-sm font-bold flex items-center gap-1.5 px-3 py-1.5 rounded-full border ${isCafeOpenNow(result.openingHours) ? 'bg-success-50 text-success-700 border-success-200 dark:bg-success-900/40 dark:text-success-300 dark:border-success-800' : 'bg-error-50 text-error-700 border-error-200 dark:bg-error-900/40 dark:text-error-300 dark:border-error-800'}`}>
                                        <div className={`w-2 h-2 rounded-full animate-pulse ${isCafeOpenNow(result.openingHours) ? 'bg-success-500' : 'bg-error-500'}`}></div>
                                        {isCafeOpenNow(result.openingHours) ? 'Open Now' : 'Closed'}
                                    </span>
                                    <span className="text-sm font-semibold text-text-secondary flex items-center bg-bg-secondary px-3 py-1.5 rounded-full border border-border">
                                        <Clock size={16} className="mr-2 text-primary-500" />
                                        {result.openingHours || 'Hours not set'}
                                    </span>
                                </div>
                                <a
                                    href={toMapUrl(result.location)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 text-primary-600 dark:text-primary-400 no-underline font-bold text-base transition-all duration-200 hover:text-primary-500 hover:gap-3 w-fit group/link"
                                >
                                    <MapPin size={20} className="transition-transform duration-200 group-hover/link:translate-x-1" />
                                    <span>Get Directions</span>
                                </a>
                                {result.notes && <p className="text-lg text-text-secondary italic border-l-4 border-primary-500/50 pl-4 py-1 m-0">"{result.notes}"</p>}
                                <div className="flex flex-wrap gap-2 mt-2">
                                    {result.amenities && result.amenities.map(key => {
                                        const am = AMENITIES_MAP[key];
                                        return am ? (
                                            <span key={key} className="bg-bg-secondary text-text-primary px-3 py-2 rounded-lg text-sm font-medium flex items-center gap-2 border border-border shadow-soft-sm">
                                                <span className="text-primary-500">{am.icon}</span> {am.label}
                                            </span>
                                        ) : null;
                                    })}
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </section>

            {/* Cafe List Section */}
            <section className="relative z-10">
                <div className="flex flex-col sm:flex-row justify-between items-center sm:items-end gap-4 mb-8 border-b border-border/50 pb-4">
                    <h2 className="text-3xl font-extrabold text-text-primary m-0 tracking-tight">My Collection</h2>
                    <button className="bg-card text-text-primary font-bold py-2 px-6 rounded-full border border-border shadow-soft-sm transition-all duration-200 hover:bg-bg-tertiary hover:-translate-y-0.5 hover:shadow-soft-md flex items-center gap-2 cursor-pointer" onClick={openAddModal}>
                        <span className="text-primary-500 text-xl leading-none">+</span> Add Café
                    </button>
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
