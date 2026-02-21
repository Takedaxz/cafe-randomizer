import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { useScrollLock } from '../hooks/useScrollLock';

const HowToModal = ({ isOpen, onClose }) => {
    const STORAGE_KEY = 'cafe_randomizer_v1_howto_seen';
    const [dontShowAgain, setDontShowAgain] = useState(false);

    useScrollLock(isOpen);

    const handleClose = () => {
        if (dontShowAgain) {
            console.log('[HowToModal] Setting storage key to seen');
            localStorage.setItem(STORAGE_KEY, 'true');
        }
        onClose();
    };

    if (!isOpen) return null;

    return createPortal(
        <div className="fixed inset-0 w-full h-full bg-black/50 z-[1000] flex items-center justify-center p-4 backdrop-blur-[2px] animate-fadeIn" onClick={handleClose}>
            <div
                className="bg-modal rounded-xl shadow-xl w-full max-w-[400px] max-h-[90vh] overflow-y-auto animate-slideIn relative z-[1001] transition-all duration-150"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="p-6 border-b border-border flex justify-between items-center transition-colors duration-150">
                    <h3 className="text-xl font-semibold text-text-primary m-0 transition-colors duration-150">How to Use</h3>
                    <button className="bg-transparent border-none text-2xl text-text-secondary cursor-pointer p-1 rounded-sm transition-all duration-150 hover:bg-button-hover hover:text-text-primary" onClick={handleClose} aria-label="Close">
                        <X size={20} />
                    </button>
                </div>
                <div className="modal-body p-8 text-left">
                    <ol className="mb-6 pl-6 list-decimal">
                        <li><strong>Add cafés</strong> you like using the <b>+ Add Café</b> button.</li>
                        <li>Click <b>Shuffle</b> to get a random suggestion from your list.</li>
                        <li>Use the <b>eye</b> button to temporarily hide a café from the shuffle.</li>
                        <li>Edit or delete cafés anytime from your list.</li>
                        <li>All your data is saved in your browser (no account needed).</li>
                    </ol>
                    <label className="flex items-center gap-2 cursor-pointer">
                        <input
                            type="checkbox"
                            checked={dontShowAgain}
                            onChange={(e) => setDontShowAgain(e.target.checked)}
                        /> Don't show this again
                    </label>
                </div>
            </div>
        </div>,
        document.body
    );
};

export default HowToModal;