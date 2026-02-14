import React from 'react';
import { Heart } from 'lucide-react';
import { useFavorites } from '../context/FavoritesContext';

const PokemonCard = ({ pokemon }) => {
    const { toggleFavorite, isFavorite } = useFavorites();

    return (
        <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-shadow group relative">
            <button
                onClick={() => toggleFavorite('pokemon', pokemon)}
                className={`absolute top-4 right-4 p-2 rounded-full transition z-10 ${isFavorite('pokemon', pokemon.id) ? 'bg-red-50 text-red-500' : 'bg-gray-50 text-gray-400 hover:text-red-500'
                    }`}
            >
                <Heart fill={isFavorite('pokemon', pokemon.id) ? 'currentColor' : 'none'} size={20} />
            </button>

            <div className="bg-gray-100 p-8 flex justify-center items-center h-48">
                <img src={pokemon.image} alt={pokemon.name} className="h-full object-contain group-hover:scale-110 transition-transform" />
            </div>

            <div className="p-4 text-center">
                <span className="text-xs font-mono text-gray-400">#{String(pokemon.id).padStart(3, '0')}</span>
                <h3 className="text-xl font-bold capitalize mt-1 text-gray-800">{pokemon.name}</h3>
                <div className="flex justify-center gap-2 mt-2">
                    {pokemon.types.map(t => (
                        <span key={t} className="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-xs font-semibold capitalize">
                            {t}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default PokemonCard;
