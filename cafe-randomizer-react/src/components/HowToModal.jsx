
import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { Link } from 'react-router-dom';

const HowToModal = ({ isOpen, onClose }) => {
    const [dontShowAgain, setDontShowAgain] = useState(false);

    useEffect(() => {
        const stored = localStorage.getItem('cafe-randomizer-howto-seen');
        if (stored === 'true' && isOpen) {
            // If we wanted to auto-hide if seen, we would check this before opening.
            // But if user manually opens it (e.g. from Settings), we should show it.
            // For auto-popup logic, that should be in the parent component.
        }
    }, [isOpen]);

    const handleClose = () => {
        if (dontShowAgain) {
            localStorage.setItem('cafe-randomizer-howto-seen', 'true');
        }
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="modal show">
            <div className="modal-overlay" onClick={handleClose}></div>
            <div className="modal-content" style={{ maxWidth: '400px' }}>
                <div className="modal-header">
                    <h3>How to Use</h3>
                    <button className="modal-close" onClick={handleClose} aria-label="Close">
                        <X size={20} />
                    </button>
                </div>
                <div className="modal-body" style={{ padding: '2rem', textAlign: 'left' }}>
                    <ol style={{ marginBottom: '1.5rem', paddingLeft: '1.5rem' }}>
                        <li><strong>Add cafés</strong> you like using the <b>+ Add Café</b> button.</li>
                        <li>Click <b>Shuffle</b> to get a random suggestion from your list.</li>
                        <li>Use the <b>eye</b> button to temporarily hide a café from the shuffle.</li>
                        <li>Edit or delete cafés anytime from your list.</li>
                        <li>All your data is saved in your browser (no account needed).</li>
                    </ol>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.5em', cursor: 'pointer' }}>
                        <input
                            type="checkbox"
                            checked={dontShowAgain}
                            onChange={(e) => setDontShowAgain(e.target.checked)}
                        /> Don't show this again
                    </label>
                </div>
            </div>
        </div>
    );
};

export default HowToModal;
