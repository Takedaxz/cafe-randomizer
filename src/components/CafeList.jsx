
import React from 'react';
import { useCafe } from '../context/CafeContext';
import CafeCard from './CafeCard';

const CafeList = ({ onEditCafe }) => {
    const { cafes } = useCafe();

    if (!cafes || cafes.length === 0) {
        return (
            <div className="rounded-[28px] border border-dashed border-border bg-card/60 p-8 text-left text-text-muted shadow-soft-sm">
                <div className="text-[0.72rem] font-semibold uppercase tracking-[0.22em]">Start the shortlist</div>
                <p className="mt-3 max-w-[36rem] text-base leading-7 text-text-secondary">
                    Add a few places you would genuinely work from again. Once the list feels trustworthy, the shuffle becomes useful.
                </p>
            </div>
        );
    }

    const sortedCafes = [...cafes].sort((a, b) => a.name.localeCompare(b.name));

    return (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {sortedCafes.map((cafe) => (
                <CafeCard key={cafe.id} cafe={cafe} onEdit={onEditCafe} />
            ))}
        </div>
    );
};

export default CafeList;
