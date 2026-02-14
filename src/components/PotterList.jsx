import React from 'react';
import PotterCard from './PotterCard';

const PotterList = ({ characters }) => {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {characters.map(c => (
                <PotterCard key={c.id} character={c} />
            ))}
        </div>
    );
};

export default PotterList;
