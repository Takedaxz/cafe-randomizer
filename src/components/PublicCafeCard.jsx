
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
        // Create a new cafe object without ID (let context generate it)
        const { id: _id, image: _image, ...cafeData } = cafe;
        addCafe(cafeData);
        addToast('Café added to your list!', 'success');
    };

    const locationUrl = toMapUrl(cafe.location);

    return (
        <div className="bg-card border border-border rounded-2xl flex flex-col overflow-hidden transition-all duration-300 shadow-soft-md hover:-translate-y-2 hover:shadow-soft-xl group/card">
            {cafe.image && (
                <div className="w-full h-48 overflow-hidden relative">
                    <img src={cafe.image} alt={cafe.name} className="w-full h-full object-cover transition-transform duration-700 group-hover/card:scale-110 brightness-[1.15] contrast-[1.05]" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/15 to-transparent"></div>
                </div>
            )}
            <div className="p-6 flex flex-col flex-1 gap-4">
                <div className="flex justify-between items-start gap-4">
                    <h3 className="text-xl font-bold text-text-primary m-0 leading-tight">{cafe.name}</h3>
                </div>

                <div className="flex flex-col gap-2">
                    {cafe.openingHours && (
                        <div className="flex gap-2 items-center text-sm font-medium">
                            <span className={`text-[11px] uppercase tracking-wider font-extrabold flex items-center gap-1.5 px-2 py-0.5 rounded-full border ${isCafeOpenNow(cafe.openingHours) ? 'bg-success-50 text-success-700 border-success-200 dark:bg-success-900/40 dark:text-success-300 dark:border-success-800' : 'bg-error-50 text-error-700 border-error-200 dark:bg-error-900/40 dark:text-error-300 dark:border-error-800'}`}>
                                <div className={`w-1.5 h-1.5 rounded-full animate-pulse ${isCafeOpenNow(cafe.openingHours) ? 'bg-success-500' : 'bg-error-500'}`}></div>
                                {isCafeOpenNow(cafe.openingHours) ? 'Open' : 'Closed'}
                            </span>
                            <span className="text-text-secondary">{cafe.openingHours}</span>
                        </div>
                    )}

                    {/* Rating */}
                    <div className="flex gap-[2px] text-warning-500 text-[1.1rem] leading-none filter drop-shadow-sm mt-1">
                        {[...Array(5)].map((_, i) => (
                            <span key={i} className={i < cafe.rating ? 'opacity-100' : 'opacity-20'}>★</span>
                        ))}
                    </div>
                </div>

                {/* Filters/Amenities */}
                <div className="flex flex-wrap gap-2 mt-auto">
                    {cafe.amenities && cafe.amenities.map(key => {
                        const amenity = AMENITIES_MAP[key];
                        if (!amenity) return null;
                        return (
                            <span key={key} title={amenity.label} className="bg-bg-secondary text-text-secondary py-1 px-2.5 rounded-md text-xs font-medium flex items-center gap-[6px] border border-border">
                                {amenity.icon}
                            </span>
                        );
                    })}
                </div>

                <div className="flex justify-between items-center mt-2 pt-4 border-t border-border/50">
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
                        className="bg-primary-500 text-white border-none py-2 px-4 rounded-lg text-sm font-bold flex items-center gap-1.5 cursor-pointer transition-all duration-200 shadow-glow-sm hover:bg-primary-600 hover:-translate-y-0.5 hover:shadow-glow"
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
