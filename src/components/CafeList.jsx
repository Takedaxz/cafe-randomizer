
import React from 'react';
import { useCafe } from '../context/CafeContext';
import CafeCard from './CafeCard';

const CafeList = ({ onEditCafe }) => {
    const { cafes } = useCafe();

    if (!cafes || cafes.length === 0) {
        return (
            <div className="empty-state text-center p-8 text-text-muted">
                <p>No cafés yet. Add one to get started!</p>
            </div>
        );
    }

    const sortedCafes = [...cafes].sort((a, b) => a.name.localeCompare(b.name));

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedCafes.map((cafe) => (
                <CafeCard key={cafe.id} cafe={cafe} onEdit={onEditCafe} />
            ))}
        </div>
    );
};

export default CafeList;
