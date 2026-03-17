
import React, { createContext, useContext, useEffect } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { v4 as uuidv4 } from 'uuid';
import { publicCafes } from '../data/publicCafes';

const CafeContext = createContext();

export const useCafe = () => {
    return useContext(CafeContext);
};

export const CafeProvider = ({ children }) => {
    // --- State ---
    const [cafes, setCafes] = useLocalStorage('cafes', []);
    const [history, setHistory] = useLocalStorage('history', []);
    const [preferences, setPreferences] = useLocalStorage('preferences', {
        theme: 'light',
        lastUsed: new Date().toISOString(),
        totalSelections: 0,
    });

    // --- Side Effects ---
    useEffect(() => {
        const theme = preferences.theme || 'light';
        document.documentElement.setAttribute('data-theme', theme);
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [preferences.theme]);

    useEffect(() => {
        if (!cafes.length) return;

        let hasUpdates = false;
        const hydratedCafes = cafes.map((cafe) => {
            if (cafe.image) return cafe;

            const matchedPublicCafe = publicCafes.find(
                (publicCafe) => publicCafe.name.trim().toLowerCase() === cafe.name.trim().toLowerCase()
            );

            if (!matchedPublicCafe?.image) return cafe;

            hasUpdates = true;
            return { ...cafe, image: matchedPublicCafe.image };
        });

        if (hasUpdates) {
            setCafes(hydratedCafes);
        }
    }, [cafes, setCafes]);

    // --- Theme Actions ---
    const toggleTheme = () => {
        setPreferences(prev => ({
            ...prev,
            theme: prev.theme === 'dark' ? 'light' : 'dark'
        }));
    };

    // --- Cafe Actions ---

    const addCafe = (cafeData) => {
        const trimmedName = cafeData.name.trim();

        // Check for duplicate names
        const exists = cafes.some(c => c.name.toLowerCase() === trimmedName.toLowerCase());
        if (exists) {
            return { success: false, error: 'A café with this exact name already exists in your collection.' };
        }

        const newCafe = {
            id: uuidv4(),
            name: trimmedName,
            location: cafeData.location.trim(),
            rating: parseInt(cafeData.rating) || 5,
            amenities: Array.isArray(cafeData.amenities) ? cafeData.amenities : [],
            image: cafeData.image ? cafeData.image.trim() : '',
            isFavorite: false,
            isExcluded: false,
            dateAdded: new Date().toISOString(),
            lastVisited: null,
            notes: cafeData.notes ? cafeData.notes.trim() : '',
            openingHours: cafeData.openingHours ? cafeData.openingHours.trim() : '',
        };

        setCafes((prevInternal) => [newCafe, ...prevInternal]);
        return { success: true, cafe: newCafe };
    };

    const updateCafe = (id, updates) => {
        if (updates.name) {
            const trimmedName = updates.name.trim();
            const exists = cafes.some(c => c.id !== id && c.name.toLowerCase() === trimmedName.toLowerCase());
            if (exists) {
                return { success: false, error: 'A café with this exact name already exists in your collection.' };
            }
            updates.name = trimmedName;
        }

        setCafes((prevInternal) =>
            prevInternal.map((cafe) => (cafe.id === id ? { ...cafe, ...updates } : cafe))
        );
        return { success: true };
    };

    const deleteCafe = (id) => {
        setCafes((prevInternal) => prevInternal.filter((cafe) => cafe.id !== id));
        return { success: true };
    };

    const toggleFavorite = (id) => {
        const cafe = cafes.find((c) => c.id === id);
        if (!cafe) return { success: false, error: 'Cafe not found' };
        return updateCafe(id, { isFavorite: !cafe.isFavorite });
    };

    const toggleExcluded = (id) => {
        const cafe = cafes.find((c) => c.id === id);
        if (!cafe) return { success: false, error: 'Cafe not found' };
        return updateCafe(id, { isExcluded: !cafe.isExcluded });
    };

    const updateLastVisited = (id) => {
        return updateCafe(id, { lastVisited: new Date().toISOString() });
    };

    // --- History Actions ---

    const addToHistory = (cafeId) => {
        const newEntry = {
            id: uuidv4(),
            cafeId,
            timestamp: new Date().toISOString(),
        };
        // Add to specific history list, limit to maybe 50?
        setHistory((prevInternal) => [newEntry, ...prevInternal].slice(0, 100)); // Keep last 100

        // Update preferences stats
        setPreferences(prev => ({
            ...prev,
            totalSelections: (prev.totalSelections || 0) + 1,
            lastUsed: new Date().toISOString()
        }));

        return { success: true };
    };

    const clearHistory = () => {
        setHistory([]);
        return { success: true };
    }

    // --- Data Management ---

    const exportData = () => {
        const data = {
            version: '1.0',
            timestamp: new Date().toISOString(),
            cafes,
            preferences,
            history,
        };
        return JSON.stringify(data, null, 2);
    };

    const importData = (jsonData) => {
        try {
            const data = JSON.parse(jsonData);
            if (data.cafes) setCafes(data.cafes);
            if (data.preferences) setPreferences(data.preferences);
            if (data.history) setHistory(data.history);
            return { success: true };
        } catch (error) {
            return { success: false, error: error.message };
        }
    };

    const resetDatabase = () => {
        setCafes([]);
        setHistory([]);
        setPreferences({
            theme: 'light',
            lastUsed: new Date().toISOString(),
            totalSelections: 0,
        });
        return { success: true };
    }

    const value = {
        cafes,
        history,
        preferences,
        addCafe,
        updateCafe,
        deleteCafe,
        toggleFavorite,
        toggleExcluded,
        updateLastVisited,
        addToHistory,
        clearHistory,
        setPreferences,
        exportData,
        importData,
        resetDatabase,
        toggleTheme
    };

    return <CafeContext.Provider value={value}>{children}</CafeContext.Provider>;
};
