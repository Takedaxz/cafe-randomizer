import React from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { useScrollLock } from '../hooks/useScrollLock';

const HowToModal = ({ isOpen, onClose }) => {
    useScrollLock(isOpen);

    if (!isOpen) return null;

    return createPortal(
        <div className="fixed inset-0 w-full h-full bg-black/50 z-[1000] flex items-center justify-center p-4 backdrop-blur-[3px] animate-fadeIn" onClick={onClose}>
            <div
                className="bg-modal rounded-[28px] shadow-soft-xl w-full max-w-[460px] max-h-[90vh] overflow-y-auto animate-slideIn relative z-[1001] transition-all duration-150 border border-border"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="p-6 border-b border-border flex justify-between items-center transition-colors duration-150">
                    <h3 className="m-0 font-display text-2xl text-text-primary transition-colors duration-150">How It Works</h3>
                    <button className="bg-transparent border-none text-2xl text-text-secondary cursor-pointer p-1 rounded-sm transition-all duration-150 hover:bg-button-hover hover:text-text-primary" onClick={onClose} aria-label="Close">
                        <X size={20} />
                    </button>
                </div>
                <div className="modal-body p-8 text-left">
                    <p className="mt-0 text-base leading-7 text-text-secondary">
                        Keep this simple: build a shortlist you trust, then let the app choose from the spots that are actually open.
                    </p>
                    <ol className="mb-6 pl-6 list-decimal space-y-3 text-text-primary">
                        <li><strong>Add cafes</strong> you would genuinely work from again.</li>
                        <li>Use <strong>favorite</strong> for repeat winners and <strong>hide</strong> for not-today spots.</li>
                        <li>Hit <strong>Shuffle</strong> when you want one answer fast.</li>
                        <li>Open directions and go before the indecision loop starts again.</li>
                    </ol>
                    <p className="mb-0 text-sm leading-6 text-text-secondary">
                        You can reopen this guide anytime from Settings.
                    </p>
                </div>
            </div>
        </div>,
        document.body
    );
};

export default HowToModal;
