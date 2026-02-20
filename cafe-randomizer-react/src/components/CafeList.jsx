
import React from 'react';
import { useCafe } from '../context/CafeContext';
import CafeCard from './CafeCard';

const CafeList = ({ onEditCafe }) => {
    const { cafes } = useCafe();

    if (!cafes || cafes.length === 0) {
        return (
            <div className="empty-state" style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-tertiary)' }}>
                <p>No cafés yet. Add one to get started!</p>
            </div>
        );
    }

    return (
        <div className="cafe-grid">
            {cafes.map((cafe) => (
                <CafeCard key={cafe.id} cafe={cafe} onEdit={onEditCafe} />
            ))}
        </div>
    );
};

export default CafeList;
