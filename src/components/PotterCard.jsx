import React from 'react';
import { Heart, User } from 'lucide-react';
import { useFavorites } from '../context/FavoritesContext';

const PotterCard = ({ character }) => {
    const { toggleFavorite, isFavorite } = useFavorites();

    return (
        <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-all group relative border-t-4 border-amber-800">
            <button
                onClick={() => toggleFavorite('potter', character)}
                className={`absolute top-4 right-4 p-2 rounded-full transition z-10 ${isFavorite('potter', character.id) ? 'bg-red-50 text-red-500' : 'bg-gray-50 text-gray-400 hover:text-red-500'
                    }`}
            >
                <Heart fill={isFavorite('potter', character.id) ? 'currentColor' : 'none'} size={20} />
            </button>

            <div className="h-64 overflow-hidden relative">
                <img src={character.image} alt={character.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4 text-white">
                    <p className="text-sm italic flex items-center gap-1"><User size={14} /> {character.species}</p>
                    <p className="text-sm font-bold mt-1">House: {character.house}</p>
                </div>
            </div>

            <div className="p-4 text-center">
                <h3 className="text-xl font-bold font-serif text-gray-800 mb-2 truncate">{character.name}</h3>
                <div className="flex justify-center">
                    <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${character.house.toLowerCase().includes('gryffindor') ? 'bg-red-50 text-red-700 border-red-200' :
                        character.house.toLowerCase().includes('slytherin') ? 'bg-green-50 text-green-700 border-green-200' :
                            character.house.toLowerCase().includes('hufflepuff') ? 'bg-yellow-50 text-yellow-700 border-yellow-200' :
                                character.house.toLowerCase().includes('ravenclaw') ? 'bg-blue-50 text-blue-700 border-blue-200' :
                                    'bg-gray-50 text-gray-600 border-gray-200'
                        }`}>
                        {character.house}
                    </span>
                </div>
            </div>
        </div>
    );
};

export default PotterCard;
