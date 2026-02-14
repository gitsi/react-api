import React, { createContext, useContext, useState, useEffect } from 'react';

const FavoritesContext = createContext(undefined);

export const FavoritesProvider = ({ children }) => {
    const [favorites, setFavorites] = useState(() => {
        const saved = localStorage.getItem('app_favorites');
        return saved ? JSON.parse(saved) : { pokemon: [], potter: [] };
    });

    useEffect(() => {
        localStorage.setItem('app_favorites', JSON.stringify(favorites));
    }, [favorites]);

    const toggleFavorite = (category, item) => {
        setFavorites(prev => {
            const isFav = prev[category].some(fav => fav.id === item.id);
            if (isFav) {
                return {
                    ...prev,
                    [category]: prev[category].filter(fav => fav.id !== item.id)
                };
            } else {
                return {
                    ...prev,
                    [category]: [...prev[category], item]
                };
            }
        });
    };

    const isFavorite = (category, id) => {
        return favorites[category] ? favorites[category].some(fav => fav.id === id) : false;
    };

    return (
        <FavoritesContext.Provider value={{ favorites, toggleFavorite, isFavorite }}>
            {children}
        </FavoritesContext.Provider>
    );
};

export const useFavorites = () => {
    const context = useContext(FavoritesContext);
    if (!context) {
        throw new Error('useFavorites must be used within a FavoritesProvider');
    }
    return context;
};
