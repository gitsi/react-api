import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { ChevronLeft, ChevronRight, Loader2 } from 'lucide-react';

const Carousel = () => {
    const [items, setItems] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [loading, setLoading] = useState(true);

    const fetchFeatured = useCallback(async () => {
        try {
            setLoading(true);
            // Fetch 3 random Pokemon from first 151
            const pokeIds = [1, 4, 7, 25, 133].sort(() => 0.5 - Math.random()).slice(0, 3);
            const pokeData = await Promise.all(
                pokeIds.map(async (id) => {
                    const res = await axios.get(`https://pokeapi.co/api/v2/pokemon/${id}`);
                    return {
                        id: res.data.id,
                        name: res.data.name,
                        image: res.data.sprites.other['official-artwork'].front_default,
                        type: 'pokemon',
                        subtitle: 'Featured Pokémon'
                    };
                })
            );

            // Fetch 3 Potter characters
            const potterRes = await axios.get('https://api.potterdb.com/v1/characters');
            const characters = potterRes.data.data.slice(0, 5).sort(() => 0.5 - Math.random()).slice(0, 3);
            const potterData = characters.map((char) => ({
                id: char.id,
                name: char.attributes.name,
                image: char.attributes.image || `https://ui-avatars.com/api/?name=${encodeURIComponent(char.attributes.name)}&background=random`,
                type: 'potter',
                subtitle: 'Wizarding World'
            }));

            setItems([...pokeData, ...potterData].sort(() => 0.5 - Math.random()));
        } catch (error) {
            console.error('Error fetching carousel items:', error);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchFeatured();
    }, [fetchFeatured]);

    useEffect(() => {
        if (items.length === 0) return;
        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % items.length);
        }, 5000);
        return () => clearInterval(interval);
    }, [items.length]);

    const next = () => setCurrentIndex((prev) => (prev + 1) % items.length);
    const prev = () => setCurrentIndex((prev) => (prev - 1 + items.length) % items.length);

    if (loading) {
        return (
            <div className="h-96 w-full flex items-center justify-center bg-gray-50 rounded-3xl">
                <Loader2 className="animate-spin text-indigo-600" size={48} />
            </div>
        );
    }

    if (items.length === 0) return null;

    const currentItem = items[currentIndex];

    return (
        <div className="relative h-96 w-full overflow-hidden rounded-3xl bg-white shadow-lg group">
            <div className="absolute inset-0 transition-opacity duration-1000 ease-in-out">
                <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent z-10" />
                <img
                    src={currentItem.image}
                    alt={currentItem.name}
                    className="w-full h-full object-contain md:object-cover transform translate-x-1/4"
                />
            </div>

            <div className="relative z-20 h-full flex flex-col justify-center p-8 md:p-16 space-y-4 max-w-xl text-white">
                <span className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-bold uppercase tracking-widest w-fit">
                    {currentItem.subtitle}
                </span>
                <h2 className="text-4xl md:text-6xl font-black capitalize drop-shadow-lg">
                    {currentItem.name}
                </h2>
                <div className="pt-4">
                    <a
                        href={currentItem.type === 'pokemon' ? '/pokemon' : '/potter'}
                        className="px-8 py-3 bg-white text-gray-900 rounded-full font-bold hover:bg-gray-100 transition-colors inline-block"
                    >
                        View Details
                    </a>
                </div>
            </div>

            <button
                onClick={prev}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-2 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity"
            >
                <ChevronLeft size={24} />
            </button>
            <button
                onClick={next}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-2 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity"
            >
                <ChevronRight size={24} />
            </button>

            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex gap-2">
                {items.map((_, idx) => (
                    <button
                        key={idx}
                        onClick={() => setCurrentIndex(idx)}
                        className={`w-2 h-2 rounded-full transition-all ${idx === currentIndex ? 'w-8 bg-white' : 'bg-white/50'
                            }`}
                    />
                ))}
            </div>
        </div>
    );
};

export default Carousel;
