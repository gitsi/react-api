import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { FavoritesProvider } from './context/FavoritesContext';
import './style.css';
import { Search, Heart, ArrowRight } from 'lucide-react';
import PokemonPage from './pages/PokemonPage';
import PotterPage from './pages/PotterPage';
import FavoritesPage from './pages/FavoritesPage';

import Carousel from './components/Carousel';
import ReduxCounter from './components/ReduxCounter';

const HomePage = () => (
    <div className="p-8 max-w-5xl mx-auto space-y-12 py-12">
        <div className="text-center space-y-4">
            <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-amber-600 mb-4">
                Multi-API Explorer
            </h1>
            <p className="text-xl text-gray-600">
                A premium dashboard to explore Pokemon data and Wizarding World records.
            </p>
        </div>

        <Carousel />

        <div className="max-w-xl mx-auto">
            <ReduxCounter />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8">
            <a href="/pokemon" className="group p-8 bg-white border border-indigo-100 rounded-3xl shadow-sm hover:shadow-xl hover:scale-[1.02] transition-all relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Search size={80} className="text-indigo-600" />
                </div>
                <h2 className="text-3xl font-bold text-indigo-700 mb-2">Pokédex</h2>
                <p className="text-gray-500 text-lg">Browse, search, and favorite your favorite Pokémon from the Kanto region.</p>
                <div className="mt-6 flex items-center text-indigo-600 font-bold">
                    Explore Now <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" />
                </div>
            </a>

            <a href="/potter" className="group p-8 bg-white border border-amber-100 rounded-3xl shadow-sm hover:shadow-xl hover:scale-[1.02] transition-all relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Search size={80} className="text-amber-600" />
                </div>
                <h2 className="text-3xl font-bold text-amber-700 mb-2">Wizarding World</h2>
                <p className="text-gray-500 text-lg">Retrieve records of witches, wizards, and magical beings from the PotterDB.</p>
                <div className="mt-6 flex items-center text-amber-600 font-bold">
                    Explore Now <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" />
                </div>
            </a>
        </div>
    </div>
);

const App = () => {
    return (
        <FavoritesProvider>
            <Router>
                <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-900">
                    <header className="bg-white/80 backdrop-blur-md border-b sticky top-0 z-50">
                        <nav className="max-w-7xl mx-auto px-6 h-16 flex justify-between items-center">
                            <a href="/" className="font-black text-2xl tracking-tight bg-clip-text text-transparent bg-gradient-to-br from-indigo-600 to-indigo-400">
                                API.DASH
                            </a>
                            <div className="flex items-center gap-8">
                                <a href="/pokemon" className="font-semibold text-slate-600 hover:text-indigo-600 transition">Pokemon</a>
                                <a href="/potter" className="font-semibold text-slate-600 hover:text-amber-600 transition">Potter</a>
                                <a href="/favorites" className="relative font-semibold text-slate-600 hover:text-red-500 transition px-4 py-2 bg-slate-100 rounded-full flex items-center gap-2">
                                    <Heart size={18} /> Favorites
                                </a>
                            </div>
                        </nav>
                    </header>

                    <main className="max-w-7xl mx-auto">
                        <Routes>
                            <Route path="/" element={<HomePage />} />
                            <Route path="/pokemon" element={<PokemonPage />} />
                            <Route path="/potter" element={<PotterPage />} />
                            <Route path="/favorites" element={<FavoritesPage />} />
                        </Routes>
                    </main>
                </div>
            </Router>
        </FavoritesProvider>
    );
};

export default App;
