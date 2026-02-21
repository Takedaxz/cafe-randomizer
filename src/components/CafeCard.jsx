import React from 'react';
import { Star, Eye, EyeOff, Trash2, Edit, MapPin, Clock } from 'lucide-react';
import { useCafe } from '../context/CafeContext';
import { useConfirm } from '../context/ConfirmContext';
import { AMENITIES_MAP } from '../utils/amenities';
import { isCafeOpenNow, toMapUrl } from '../utils/cafeUtils';

const CafeCard = ({ cafe, onEdit }) => {
  const { toggleFavorite, toggleExcluded, deleteCafe } = useCafe();
  const { confirm } = useConfirm();

  const handleDelete = async () => {
    if (await confirm({ title: 'Delete Café', message: `Are you sure you want to delete ${cafe.name}?`, type: 'danger' })) {
      deleteCafe(cafe.id);
    }
  };

  return (
    <div className={`bg-card/95 backdrop-blur-md border border-border/80 dark:border-white/10 rounded-2xl p-6 transition-all duration-300 flex flex-col gap-4 relative shadow-glass hover:-translate-y-2 hover:shadow-soft-xl hover:border-border group/card ${cafe.isExcluded ? 'opacity-50 grayscale-[0.8]' : ''}`}>
      <div className="flex justify-between items-start gap-4">
        <h3 className="text-lg font-bold text-text-primary m-0 leading-tight break-words">
          {cafe.name}
          {cafe.isExcluded && <span className="text-muted"> (Hidden)</span>}
        </h3>
        <div className="flex gap-1">
          <button
            className={`bg-transparent border-none cursor-pointer p-2 rounded-xl transition-all duration-200 flex items-center justify-center hover:bg-bg-tertiary hover:scale-110 ${cafe.isFavorite ? 'text-warning-500 drop-shadow-sm' : 'text-text-secondary hover:text-text-primary'}`}
            onClick={() => toggleFavorite(cafe.id)}
            title={cafe.isFavorite ? "Unmark Favorite" : "Mark Favorite"}
          >
            <Star size={18} fill={cafe.isFavorite ? "currentColor" : "none"} />
          </button>
          <button
            className="bg-transparent border-none text-text-secondary cursor-pointer p-2 rounded-xl transition-all duration-200 flex items-center justify-center hover:bg-bg-tertiary hover:text-text-primary hover:scale-110"
            onClick={() => toggleExcluded(cafe.id)}
            title={cafe.isExcluded ? "Include in Shuffle" : "Exclude from Shuffle"}
          >
            {cafe.isExcluded ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
          <button
            className="bg-transparent border-none text-text-secondary cursor-pointer p-2 rounded-xl transition-all duration-200 flex items-center justify-center hover:bg-bg-tertiary hover:text-text-primary hover:scale-110"
            onClick={() => onEdit && onEdit(cafe)}
            title="Edit"
          >
            <Edit size={18} />
          </button>
          <button
            className="bg-transparent border-none text-text-secondary cursor-pointer p-2 rounded-xl transition-all duration-200 flex items-center justify-center hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-error-500 hover:scale-110"
            onClick={handleDelete}
            title="Delete"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-4 flex-1">
        <div className="flex flex-col gap-1">
          <div className="flex gap-[2px] text-warning-500 text-[1.2rem] leading-none filter drop-shadow-sm">
            {[...Array(5)].map((_, i) => (
              <span key={i} className={i < cafe.rating ? 'opacity-100' : 'opacity-20'}>★</span>
            ))}
          </div>
          <span className="text-sm text-text-secondary font-medium flex items-center bg-bg-secondary w-fit px-2.5 py-1 rounded-full border border-border">
            <Clock size={14} className="inline-block mr-1.5 text-primary-500" />
            {cafe.openingHours || 'Hours not set'}
          </span>
        </div>

        <a
          href={toMapUrl(cafe.location)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-[6px] text-primary-600 no-underline text-sm font-semibold transition-all duration-150 w-fit hover:text-primary-500 hover:gap-2 group/link"
        >
          <MapPin size={16} className="transition-transform duration-150 group-hover/link:translate-x-0.5" />
          <span>View on Maps</span>
        </a>

        {cafe.notes && <p className="text-sm text-text-secondary italic leading-relaxed m-0 line-clamp-3">{cafe.notes}</p>}

        {cafe.openingHours && (
          <div className="flex gap-2 items-center text-sm font-medium">
            <span className={`text-[11px] uppercase tracking-wider font-extrabold flex items-center gap-1.5 px-2 py-0.5 rounded-full border ${isCafeOpenNow(cafe.openingHours) ? 'bg-success-50 text-success-700 border-success-200 dark:bg-success-900/40 dark:text-success-300 dark:border-success-800' : 'bg-error-50 text-error-700 border-error-200 dark:bg-error-900/40 dark:text-error-300 dark:border-error-800'}`}>
              <div className={`w-1.5 h-1.5 rounded-full animate-pulse ${isCafeOpenNow(cafe.openingHours) ? 'bg-success-500' : 'bg-error-500'}`}></div>
              {isCafeOpenNow(cafe.openingHours) ? 'Open' : 'Closed'}
            </span>
            <span className="text-text-secondary">{cafe.openingHours}</span>
          </div>
        )}

        {cafe.amenities && cafe.amenities.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-auto">
            {cafe.amenities.map(key => {
              const amenity = AMENITIES_MAP[key];
              if (!amenity) return null;
              return (
                <span key={key} className="bg-bg-secondary text-text-secondary py-1 px-2.5 rounded-md text-xs font-medium flex items-center gap-[6px] border border-border transition-all duration-150 hover:border-primary-300 hover:bg-primary-50 hover:text-primary-700" title={amenity.label}>
                  {amenity.icon}
                  <span>{amenity.label}</span>
                </span>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default CafeCard;
