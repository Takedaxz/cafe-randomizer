import React, { createContext, useContext, useState, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { AlertTriangle, X } from 'lucide-react';
import { useScrollLock } from '../hooks/useScrollLock';

const ConfirmContext = createContext();

export const ConfirmProvider = ({ children }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [options, setOptions] = useState({
        title: '',
        message: '',
        confirmText: 'Confirm',
        cancelText: 'Cancel',
        type: 'danger'
    });
    const [resolveFn, setResolveFn] = useState(null);

    const confirm = useCallback((config) => {
        setOptions(prev => ({ ...prev, ...config }));
        setIsOpen(true);
        return new Promise((resolve) => {
            setResolveFn(() => resolve);
        });
    }, []);

    const handleConfirm = () => {
        setIsOpen(false);
        if (resolveFn) resolveFn(true);
    };

    const handleCancel = () => {
        setIsOpen(false);
        if (resolveFn) resolveFn(false);
    };

    return (
        <ConfirmContext.Provider value={{ confirm }}>
            {children}
            <ConfirmDialog
                isOpen={isOpen}
                options={options}
                onConfirm={handleConfirm}
                onCancel={handleCancel}
            />
        </ConfirmContext.Provider>
    );
};

export const useConfirm = () => {
    const context = useContext(ConfirmContext);
    if (!context) throw new Error('useConfirm must be used within ConfirmProvider');
    return context;
};

const ConfirmDialog = ({ isOpen, options, onConfirm, onCancel }) => {
    useScrollLock(isOpen);

    if (!isOpen) return null;

    return createPortal(
        <div className="fixed inset-0 w-full h-full bg-black/60 z-[9999] flex items-center justify-center p-4 backdrop-blur-md animate-fadeIn" onClick={onCancel}>
            <div
                className="bg-card w-full max-w-sm rounded-2xl shadow-soft-xl border border-border overflow-hidden animate-slideInUp text-center p-6"
                onClick={e => e.stopPropagation()}
            >
                <div className={`mx-auto w-16 h-16 rounded-full flex items-center justify-center mb-4 ${options.type === 'danger' ? 'bg-error-100 text-error-500 dark:bg-error-900/30' : 'bg-warning-100 text-warning-500 dark:bg-warning-900/30'}`}>
                    <AlertTriangle size={32} />
                </div>
                <h3 className="text-xl font-bold text-text-primary mb-2 m-0">{options.title || 'Confirm Action'}</h3>
                <p className="text-text-secondary mb-8">{options.message}</p>
                <div className="flex gap-3">
                    <button
                        className="flex-1 py-3 px-4 bg-bg-secondary text-text-primary rounded-xl font-bold border border-border transition-colors hover:bg-bg-tertiary"
                        onClick={onCancel}
                    >
                        {options.cancelText}
                    </button>
                    <button
                        className={`flex-1 py-3 px-4 text-white rounded-xl font-bold shadow-glow-sm transition-transform hover:-translate-y-0.5 ${options.type === 'danger' ? 'bg-error-500 hover:bg-error-600' : 'bg-primary-500 hover:bg-primary-600'}`}
                        onClick={onConfirm}
                    >
                        {options.confirmText}
                    </button>
                </div>
            </div>
        </div>,
        document.body
    );
};
