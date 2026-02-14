import React from 'react';
import { Heart, Trash2, ArrowRight } from 'lucide-react';
import { useFavorites } from '../context/FavoritesContext';

const FavoritesPage = () => {
    const { favorites, toggleFavorite } = useFavorites();

    const totalFavorites = favorites.pokemon.length + favorites.potter.length;

    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold text-gray-800 mb-8">My Favorites</h1>

            {totalFavorites === 0 ? (
                <div className="text-center py-24 bg-white rounded-3xl shadow-inner border border-dashed border-gray-200">
                    <Heart className="mx-auto text-gray-200 mb-4" size={64} />
                    <p className="text-gray-500 text-xl">You haven't favorited anything yet.</p>
                    <div className="mt-8 flex justify-center gap-4">
                        <a href="/pokemon" className="px-6 py-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition flex items-center gap-2">
                            Pokemon <ArrowRight size={18} />
                        </a>
                        <a href="/potter" className="px-6 py-2 bg-amber-600 text-white rounded-full hover:bg-amber-700 transition flex items-center gap-2">
                            Potter <ArrowRight size={18} />
                        </a>
                    </div>
                </div>
            ) : (
                <div className="space-y-12">
                    {/* Pokemon Favorites */}
                    {favorites.pokemon.length > 0 && (
                        <section>
                            <h2 className="text-2xl font-bold text-indigo-700 mb-6 flex items-center gap-2">
                                Poké Favorites <span className="text-sm bg-indigo-100 text-indigo-700 px-2 rounded-full">{favorites.pokemon.length}</span>
                            </h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                                {favorites.pokemon.map(p => (
                                    <div key={p.id} className="bg-white rounded-xl shadow-sm border p-4 flex items-center gap-4 group">
                                        <img src={p.image} alt={p.name} className="w-16 h-16 object-contain" />
                                        <div className="flex-1 min-w-0">
                                            <h3 className="font-bold capitalize truncate">{p.name}</h3>
                                            <p className="text-xs text-gray-500">Pokemon #{p.id}</p>
                                        </div>
                                        <button
                                            onClick={() => toggleFavorite('pokemon', p)}
                                            className="p-2 text-gray-300 hover:text-red-500 transition"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Potter Favorites */}
                    {favorites.potter.length > 0 && (
                        <section>
                            <h2 className="text-2xl font-bold text-amber-700 mb-6 flex items-center gap-2 font-serif">
                                Wizarding Favorites <span className="text-sm bg-amber-100 text-amber-700 px-2 rounded-full font-sans">{favorites.potter.length}</span>
                            </h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                                {favorites.potter.map(c => (
                                    <div key={c.id} className="bg-white rounded-xl shadow-sm border p-4 flex items-center gap-4 group">
                                        <img src={c.image} alt={c.name} className="w-16 h-16 object-cover rounded-full border-2 border-amber-200" />
                                        <div className="flex-1 min-w-0">
                                            <h3 className="font-bold truncate font-serif">{c.name}</h3>
                                            <p className="text-xs text-gray-500 truncate">{c.house}</p>
                                        </div>
                                        <button
                                            onClick={() => toggleFavorite('potter', c)}
                                            className="p-2 text-gray-300 hover:text-red-500 transition"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}
                </div>
            )}
        </div>
    );
};

export default FavoritesPage;
