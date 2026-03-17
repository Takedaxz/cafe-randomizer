
import React from 'react';
import { MapPin, Plus } from 'lucide-react';
import { AMENITIES_MAP } from '../utils/amenities';
import { useCafe } from '../context/CafeContext';
import { useToast } from './Toast';
import { isCafeOpenNow, toMapUrl } from '../utils/cafeUtils';

const PublicCafeCard = ({ cafe }) => {
    const { addCafe } = useCafe();
    const { addToast } = useToast();

    const handleAdd = () => {
        const { id: _id, ...cafeData } = cafe;
        addCafe(cafeData);
        addToast('Café added to your list!', 'success');
    };

    const locationUrl = toMapUrl(cafe.location);

    return (
        <div className="flex h-full flex-col overflow-hidden rounded-[30px] border border-border bg-card/82 shadow-soft-md backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-soft-lg group/card">
            {cafe.image && (
                <div className="w-full h-48 overflow-hidden relative">
                    <img src={cafe.image} alt={cafe.name} className="w-full h-full object-cover transition-transform duration-700 group-hover/card:scale-105 brightness-[1.06] contrast-[1.02]" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
                </div>
            )}
            <div className="flex flex-1 flex-col gap-4 p-6">
                <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                        <div className="mb-2 inline-flex rounded-full bg-primary-100 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-primary-600">
                            Public archive
                        </div>
                        <h3 className="m-0 text-xl font-bold leading-tight text-text-primary">{cafe.name}</h3>
                    </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                    {cafe.openingHours && (
                        <div className="flex gap-2 items-center text-sm font-medium">
                            <span className={`text-[11px] uppercase tracking-wider font-extrabold flex items-center gap-1.5 px-2 py-0.5 rounded-full border ${isCafeOpenNow(cafe.openingHours) ? 'bg-success-50 text-success-700 border-success-200 dark:bg-success-900/40 dark:text-success-300 dark:border-success-800' : 'bg-error-50 text-error-700 border-error-200 dark:bg-error-900/40 dark:text-error-300 dark:border-error-800'}`}>
                                <div className={`w-1.5 h-1.5 rounded-full animate-pulse ${isCafeOpenNow(cafe.openingHours) ? 'bg-success-500' : 'bg-error-500'}`}></div>
                                {isCafeOpenNow(cafe.openingHours) ? 'Open' : 'Closed'}
                            </span>
                            <span className="text-text-secondary">{cafe.openingHours}</span>
                        </div>
                    )}

                    <div className="mt-1 flex gap-[2px] text-warning-500 text-[1.1rem] leading-none">
                        {[...Array(5)].map((_, i) => (
                            <span key={i} className={i < cafe.rating ? 'opacity-100' : 'opacity-20'}>★</span>
                        ))}
                    </div>
                </div>

                <div className="flex flex-wrap gap-2">
                    {cafe.amenities && cafe.amenities.map(key => {
                        const amenity = AMENITIES_MAP[key];
                        if (!amenity) return null;
                        return (
                            <span key={key} title={amenity.label} className="flex items-center gap-[6px] rounded-full border border-border bg-bg-secondary py-1.5 px-3 text-xs font-medium text-text-secondary">
                                <span>{amenity.icon}</span>
                                <span>{amenity.label}</span>
                            </span>
                        );
                    })}
                </div>

                <div className="mt-auto flex items-center justify-between gap-3 border-t border-border/70 pt-4">
                    <a
                        href={locationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-[6px] text-primary-600 no-underline text-sm font-semibold transition-all duration-150 hover:text-primary-500 hover:gap-2 group/link"
                    >
                        <MapPin size={16} className="transition-transform duration-150 group-hover/link:translate-x-0.5" />
                        <span>Directions</span>
                    </a>

                    <button
                        className="bg-primary-500 text-white border-none py-2 px-4 rounded-lg text-sm font-bold flex items-center gap-1.5 cursor-pointer transition-all duration-200 hover:bg-primary-600 hover:-translate-y-0.5"
                        onClick={handleAdd}
                    >
                        <Plus size={16} /> Add
                    </button>
                </div>
            </div>
        </div>
    );
};

export default PublicCafeCard;
