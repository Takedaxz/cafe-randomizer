import { useEffect } from 'react';

/**
 * Hook to lock body scroll when a modal is open.
 * Uses a global counter to ensure scroll remains locked if multiple modals are open.
 */
let lockCount = 0;

export const useScrollLock = (isOpen) => {
    useEffect(() => {
        if (isOpen) {
            lockCount++;
            document.body.style.overflow = 'hidden';
            document.body.style.paddingRight = 'var(--scrollbar-width, 0px)';
        } else if (lockCount > 0) {
            // Only decrement and unlock if we were actually locked
            // This handles the case where the component unmounts while isOpen is true
        }

        return () => {
            if (isOpen) {
                lockCount--;
                if (lockCount <= 0) {
                    lockCount = 0;
                    document.body.style.overflow = '';
                    document.body.style.paddingRight = '';
                }
            }
        };
    }, [isOpen]);

    // Initialize scrollbar width to prevent layout shift
    useEffect(() => {
        const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
        if (scrollbarWidth > 0) {
            document.documentElement.style.setProperty('--scrollbar-width', `${scrollbarWidth}px`);
        }
    }, []);
};
