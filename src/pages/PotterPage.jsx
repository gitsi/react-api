import { Search, Loader2, Filter } from 'lucide-react';
import { connect } from 'react-redux';
import { fetchPotterCharacters } from '../store/actions';
import PotterList from '../components/PotterList';

const PotterPage = ({ characters, loading, error, fetchCharacters }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedHouse, setSelectedHouse] = useState('All Houses');

    useEffect(() => {
        // Only fetch if we don't have characters already (basic cache)
        if (characters.length === 0) {
            fetchCharacters();
        }
    }, [fetchCharacters, characters.length]);

    const houses = useMemo(() => {
        const h = new Set(characters.map(c => c.house));
        return ['All Houses', ...Array.from(h).sort()];
    }, [characters]);

    const processedCharacters = useMemo(() => {
        return characters.filter(c => {
            const matchesSearch = c.name.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesHouse = selectedHouse === 'All Houses' || c.house === selectedHouse;
            return matchesSearch && matchesHouse;
        });
    }, [characters, searchTerm, selectedHouse]);

    return (
        <div className="p-6">
            <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
                <h1 className="text-3xl font-bold text-gray-800 font-serif">Potter Registry</h1>

                <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
                    <div className="relative flex-1 sm:w-80">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                        <input
                            type="text"
                            placeholder="Search characters..."
                            className="w-full pl-10 pr-4 py-2 border rounded-full focus:outline-none focus:ring-2 focus:ring-amber-500 transition"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    <div className="relative sm:w-48">
                        <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                        <select
                            className="w-full pl-10 pr-4 py-2 border rounded-full focus:outline-none focus:ring-2 focus:ring-amber-500 appearance-none bg-white cursor-pointer"
                            value={selectedHouse}
                            onChange={(e) => setSelectedHouse(e.target.value)}
                        >
                            {houses.map(house => (
                                <option key={house} value={house}>{house}</option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>

            {loading ? (
                <div className="flex justify-center items-center h-64 flex-col gap-4">
                    <Loader2 className="animate-spin text-amber-600" size={48} />
                    <p className="text-amber-800 font-serif italic">Fetching scrolls from the library...</p>
                </div>
            ) : error ? (
                <div className="text-center py-12 text-red-600 bg-red-50 rounded-3xl border border-red-100">
                    <p className="text-xl font-bold">Failed to load characters</p>
                    <p>{error}</p>
                    <button
                        onClick={fetchCharacters}
                        className="mt-4 px-6 py-2 bg-red-600 text-white rounded-full hover:bg-red-700 transition"
                    >
                        Try Again
                    </button>
                </div>
            ) : (
                <PotterList characters={processedCharacters} />
            )}

            {!loading && !error && processedCharacters.length === 0 && (
                <div className="text-center py-12">
                    <p className="text-gray-500 text-xl font-serif">The Marauder's Map shows no such wizard...</p>
                </div>
            )}
        </div>
    );
};

const mapStateToProps = (state) => ({
    characters: state.potter.characters,
    loading: state.potter.loading,
    error: state.potter.error
});

const mapDispatchToProps = (dispatch) => ({
    fetchCharacters: () => dispatch(fetchPotterCharacters())
});

export default connect(mapStateToProps, mapDispatchToProps)(PotterPage);
