
import React, { useState, useEffect, createContext, useContext } from 'react';
import { X, CheckCircle, AlertCircle, Info } from 'lucide-react';

const ToastContext = createContext();

export const ToastProvider = ({ children }) => {
    const [toasts, setToasts] = useState([]);

    // Type: 'success', 'error', 'info'
    const addToast = (message, type = 'info') => {
        const id = Date.now() + Math.random();
        setToasts(prev => [...prev, { id, message, type }]);
    };

    const removeToast = (id) => {
        setToasts(prev => prev.filter(t => t.id !== id));
    };

    return (
        <ToastContext.Provider value={{ addToast }}>
            {children}
            <div className="fixed bottom-6 right-6 z-[9999] flex flex-col gap-3 pointer-events-none">
                {toasts.map(toast => (
                    <div key={toast.id} className="pointer-events-auto">
                        <Toast {...toast} onClose={() => removeToast(toast.id)} />
                    </div>
                ))}
            </div>
        </ToastContext.Provider>
    );
};

export const useToast = () => {
    const context = useContext(ToastContext);
    if (!context) throw new Error('useToast must be used within a ToastProvider');
    return context;
};

const Toast = ({ message, type, onClose }) => {
    useEffect(() => {
        const timer = setTimeout(() => {
            onClose();
        }, 3000);
        return () => clearTimeout(timer);
    }, [onClose]);

    const icons = {
        success: <CheckCircle size={20} />,
        error: <AlertCircle size={20} />,
        info: <Info size={20} />
    };
    const styles = {
        success: 'bg-success-50/95 text-success-800 border-success-200 dark:bg-success-900/95 dark:text-success-100 dark:border-success-800',
        error: 'bg-error-50/95 text-error-800 border-error-200 dark:bg-error-900/95 dark:text-error-100 dark:border-error-800',
        info: 'bg-info-50/95 text-info-800 border-info-200 dark:bg-info-900/95 dark:text-info-100 dark:border-info-800'
    };

    return (
        <div className={`flex max-w-sm items-center gap-3 rounded-2xl border px-4 py-3 shadow-soft-md backdrop-blur-sm animate-fadeUp ${styles[type]}`} >
            <div className={`flex-shrink-0 ${type === 'success' ? 'text-success-600 dark:text-success-300' : type === 'error' ? 'text-error-600 dark:text-error-300' : 'text-info-600 dark:text-info-300'}`}>
                {icons[type]}
            </div>
            <div className="flex-1 font-semibold text-sm mr-2">{message}</div>
            <button
                className="bg-transparent border-none cursor-pointer opacity-70 hover:opacity-100 transition-opacity p-1 rounded-full hover:bg-black/5 dark:hover:bg-white/10"
                onClick={onClose}
            >
                <X size={16} />
            </button>
        </div >
    );
};
