import React from 'react';
import PokemonCard from './PokemonCard';

const PokemonList = ({ pokemon }) => {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {pokemon.map(p => (
                <PokemonCard key={p.id} pokemon={p} />
            ))}
        </div>
    );
};

export default PokemonList;
