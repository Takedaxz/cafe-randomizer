
import React, { useState, useMemo } from 'react';
import { publicCafes } from '../data/publicCafes';
import PublicCafeCard from '../components/PublicCafeCard';
import { AMENITIES_MAP } from '../utils/amenities';
import { Filter } from 'lucide-react';
import { isCafeOpenNow } from '../utils/cafeUtils';

const AllCafes = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [filterPanelOpen, setFilterPanelOpen] = useState(false);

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

    const filteredCafes = useMemo(() => {
        return publicCafes.filter(cafe => {
            // Search
            const searchLower = searchTerm.toLowerCase();
            const matchesSearch = cafe.name.toLowerCase().includes(searchLower);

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
        }).sort((a, b) => a.name.localeCompare(b.name));
    }, [searchTerm, filters]);

    return (
        <div className="w-full max-w-[1200px] mx-auto px-6 sm:px-8 py-12 relative min-h-[80vh]">
            <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[400px] h-[400px] bg-primary-500/5 rounded-full blur-[120px] pointer-events-none z-0"></div>

            <div className="text-center mb-12 relative z-10 animate-slideInUp">
                <h2 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight text-text-primary drop-shadow-sm">
                    Discover Public Cafés
                </h2>
                <p className="text-lg md:text-xl text-text-secondary max-w-2xl mx-auto leading-relaxed">
                    Browse all Bangkok cafés curated by Café Randomizer. Add cafés to your personal list with a single click!
                </p>
            </div>

            <section className="relative z-10">
                <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-8">
                    <div className="relative w-full max-w-[500px]">
                        <input
                            type="text"
                            className="w-full h-[54px] pl-12 pr-4 rounded-full border border-border bg-input transition-all duration-300 outline-none text-text-primary text-lg focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 shadow-soft-sm"
                            placeholder="Search cafés by name..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        <div className="absolute left-5 top-1/2 -translate-y-1/2 text-text-muted flex items-center justify-center">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                        </div>
                    </div>
                    <button
                        className={`h-[54px] px-8 rounded-full font-bold flex items-center gap-2 transition-all duration-300 border shadow-soft-sm hover:-translate-y-1 ${filterPanelOpen ? 'bg-primary-500 text-white border-primary-500 shadow-glow' : 'bg-input text-text-primary border-border hover:border-primary-300 hover:text-primary-500'}`}
                        onClick={() => setFilterPanelOpen(!filterPanelOpen)}
                        aria-label="Toggle filters"
                        title="Filter Cafés"
                    >
                        <Filter size={20} />
                        <span>Filters</span>
                    </button>
                </div>

                {filterPanelOpen && (
                    <div className="max-w-[700px] mx-auto mb-10 p-8 md:p-10 bg-card border border-border rounded-3xl shadow-soft-xl animate-fadeIn relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-40 h-40 bg-primary-500/10 rounded-full blur-[50px] -translate-y-1/2 translate-x-1/2 z-0"></div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 relative z-10">
                            {/* Rating */}
                            <div className="flex flex-col gap-4">
                                <h4 className="text-xs font-extrabold text-text-secondary uppercase tracking-widest m-0 flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-warning-500"></span> Minimum Rating
                                </h4>
                                <div className="flex flex-col gap-3">
                                    {[5, 4, 3, 2, 1].map(r => (
                                        <label key={r} className="flex items-center gap-3 cursor-pointer group w-fit">
                                            <div className={`w-5 h-5 rounded flex items-center justify-center border transition-all duration-200 ${filters.ratings.includes(String(r)) ? 'bg-primary-500 border-primary-500 text-white' : 'bg-bg-secondary border-border text-transparent group-hover:border-primary-400'}`}>
                                                <svg className="w-3 h-3 fill-current" viewBox="0 0 20 20"><path d="M0 11l2-2 5 5L18 3l2 2L7 18z" /></svg>
                                            </div>
                                            <input
                                                type="checkbox"
                                                className="hidden"
                                                checked={filters.ratings.includes(String(r))}
                                                onChange={() => handleFilterChange('ratings', String(r))}
                                            />
                                            <span className="text-warning-500 flex gap-1 items-center filter drop-shadow-sm">
                                                <span className="font-bold text-lg">{r}</span> <span className="text-xl leading-none -mt-1">★</span>
                                            </span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            <div className="flex flex-col gap-8">
                                {/* Opening Time */}
                                <div className="flex flex-col gap-4">
                                    <h4 className="text-xs font-extrabold text-text-secondary uppercase tracking-widest m-0 flex items-center gap-2">
                                        <span className="w-2 h-2 rounded-full bg-success-500"></span> Status
                                    </h4>
                                    <div className="flex flex-col gap-3">
                                        <label className="flex items-center gap-3 cursor-pointer group w-fit">
                                            <div className={`w-5 h-5 rounded flex items-center justify-center border transition-all duration-200 ${filters.openings.includes('open') ? 'bg-primary-500 border-primary-500 text-white' : 'bg-bg-secondary border-border text-transparent group-hover:border-primary-400'}`}>
                                                <svg className="w-3 h-3 fill-current" viewBox="0 0 20 20"><path d="M0 11l2-2 5 5L18 3l2 2L7 18z" /></svg>
                                            </div>
                                            <input
                                                type="checkbox"
                                                className="hidden"
                                                checked={filters.openings.includes('open')}
                                                onChange={() => handleFilterChange('openings', 'open')}
                                            />
                                            <span className="text-text-primary font-bold group-hover:text-primary-500 transition-colors">Open Now</span>
                                        </label>
                                        <label className="flex items-center gap-3 cursor-pointer group w-fit">
                                            <div className={`w-5 h-5 rounded flex items-center justify-center border transition-all duration-200 ${filters.openings.includes('24h') ? 'bg-primary-500 border-primary-500 text-white' : 'bg-bg-secondary border-border text-transparent group-hover:border-primary-400'}`}>
                                                <svg className="w-3 h-3 fill-current" viewBox="0 0 20 20"><path d="M0 11l2-2 5 5L18 3l2 2L7 18z" /></svg>
                                            </div>
                                            <input
                                                type="checkbox"
                                                className="hidden"
                                                checked={filters.openings.includes('24h')}
                                                onChange={() => handleFilterChange('openings', '24h')}
                                            />
                                            <span className="text-text-primary font-bold group-hover:text-primary-500 transition-colors">Open 24 Hours</span>
                                        </label>
                                    </div>
                                </div>

                                {/* Amenities */}
                                <div className="flex flex-col gap-4">
                                    <h4 className="text-xs font-extrabold text-text-secondary uppercase tracking-widest m-0 flex items-center gap-2">
                                        <span className="w-2 h-2 rounded-full bg-info-500"></span> Amenities
                                    </h4>
                                    <div className="flex flex-wrap gap-2">
                                        {Object.entries(AMENITIES_MAP).map(([key, { label, icon }]) => (
                                            <label key={key} className={`flex items-center gap-2 px-3 py-2 rounded-xl border cursor-pointer transition-all duration-200 ${filters.amenities.includes(key) ? 'bg-primary-100 border-primary-500 text-primary-700 dark:bg-primary-900/40 dark:text-primary-300 shadow-glow-sm' : 'bg-bg-secondary border-border text-text-secondary hover:border-primary-300 hover:text-text-primary hover:-translate-y-0.5 shadow-sm'}`}>
                                                <input
                                                    type="checkbox"
                                                    className="hidden"
                                                    checked={filters.amenities.includes(key)}
                                                    onChange={() => handleFilterChange('amenities', key)}
                                                />
                                                <span className="text-lg">{icon}</span>
                                                <span className="text-sm font-bold">{label}</span>
                                            </label>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredCafes.map(cafe => (
                        <PublicCafeCard key={cafe.id} cafe={cafe} />
                    ))}
                </div>
            </section>
        </div>
    );
};

export default AllCafes;
