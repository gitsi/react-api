import React, { useState, useEffect, useCallback, useMemo } from 'react';
// INTERVIEW TIP: useMemo and useCallback are essential for performance optimization.
// useCallback memoizes the function itself, while useMemo memoizes the result of a calculation.
import axios from 'axios';
import { Search, Loader2, ArrowUpDown } from 'lucide-react';
import PokemonList from '../components/PokemonList';

const PokemonPage = () => {
    const [pokemon, setPokemon] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [sortBy, setSortBy] = useState('id-asc');
    const [loading, setLoading] = useState(true);
    const [loadingMore, setLoadingMore] = useState(false);
    const [offset, setOffset] = useState(0);
    const LIMIT = 20;

    const fetchPokemon = useCallback(async (currentOffset) => {
        try {
            if (currentOffset === 0) setLoading(true);
            else setLoadingMore(true);

            const response = await axios.get(`https://pokeapi.co/api/v2/pokemon?limit=${LIMIT}&offset=${currentOffset}`);
            const results = response.data.results;

            const detailedData = await Promise.all(
                results.map(async (p) => {
                    const detail = await axios.get(p.url);
                    return {
                        id: detail.data.id,
                        name: detail.data.name,
                        image: detail.data.sprites.other['official-artwork'].front_default,
                        types: detail.data.types.map((t) => t.type.name),
                    };
                })
            );

            setPokemon(prev => currentOffset === 0 ? detailedData : [...prev, ...detailedData]);
        } catch (error) {
            console.error('Error fetching Pokemon:', error);
        } finally {
            setLoading(false);
            setLoadingMore(false);
        }
    }, []);

    useEffect(() => {
        fetchPokemon(0);
    }, [fetchPokemon]);

    const handleLoadMore = () => {
        const nextOffset = offset + LIMIT;
        setOffset(nextOffset);
        fetchPokemon(nextOffset);
    };

    // INTERVIEW TIP: useMemo here avoids re-calculating the filtered/sorted list on every render
    // unless 'pokemon', 'searchTerm', or 'sortBy' actually changes.
    const processedPokemon = useMemo(() => {
        let result = pokemon.filter(p =>
            p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.types.some(t => t.toLowerCase().includes(searchTerm.toLowerCase()))
        );

        result.sort((a, b) => {
            switch (sortBy) {
                case 'id-asc': return a.id - b.id;
                case 'id-desc': return b.id - a.id;
                case 'name-asc': return a.name.localeCompare(b.name);
                case 'name-desc': return b.name.localeCompare(a.name);
                default: return 0;
            }
        });

        return result;
    }, [pokemon, searchTerm, sortBy]);

    return (
        <div className="p-6">
            <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
                <h1 className="text-3xl font-bold text-gray-800">Pokedex</h1>

                <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
                    <div className="relative flex-1 sm:w-80">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                        <input
                            type="text"
                            placeholder="Search by name or type..."
                            className="w-full pl-10 pr-4 py-2 border rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    <div className="relative sm:w-48">
                        <ArrowUpDown className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                        <select
                            className="w-full pl-10 pr-4 py-2 border rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-500 appearance-none bg-white cursor-pointer"
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                        >
                            <option value="id-asc">ID: Low to High</option>
                            <option value="id-desc">ID: High to Low</option>
                            <option value="name-asc">Name: A-Z</option>
                            <option value="name-desc">Name: Z-A</option>
                        </select>
                    </div>
                </div>
            </div>

            {loading ? (
                <div className="flex justify-center items-center h-64">
                    <Loader2 className="animate-spin text-indigo-600" size={48} />
                </div>
            ) : (
                <>
                    <PokemonList pokemon={processedPokemon} />

                    {!searchTerm && processedPokemon.length > 0 && (
                        <div className="mt-12 flex justify-center">
                            <button
                                onClick={handleLoadMore}
                                disabled={loadingMore}
                                className="px-10 py-3 bg-indigo-600 text-white rounded-full font-bold hover:bg-indigo-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                            >
                                {loadingMore ? (
                                    <>
                                        <Loader2 className="animate-spin" size={20} /> Loading...
                                    </>
                                ) : (
                                    'Load More Pokemon'
                                )}
                            </button>
                        </div>
                    )}
                </>
            )}

            {!loading && processedPokemon.length === 0 && (
                <div className="text-center py-12">
                    <p className="text-gray-500 text-xl">No Pokemon found matching your search.</p>
                </div>
            )}
        </div>
    );
};

export default PokemonPage;
