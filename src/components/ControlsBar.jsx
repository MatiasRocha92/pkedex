import React, { useState, useRef, useEffect } from 'react';
import { useRetroAudio } from '../hooks/useRetroAudio';

export default function ControlsBar({ onSearch, onFilterType, onSort, onSearchSubmit, allPokemonNames = [] }) {
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [suggestions, setSuggestions] = useState([]);
    const [inputValue, setInputValue] = useState('');
    const { playSound } = useRetroAudio();
    const inputRef = useRef(null);

    const toggleSearch = () => {
        playSound('click');
        setIsSearchOpen(!isSearchOpen);
        if (isSearchOpen) {
            setSuggestions([]); // Clear suggestions when closing
        }
    };

    useEffect(() => {
        if (isSearchOpen && inputRef.current) {
            inputRef.current.focus();
        }
    }, [isSearchOpen]);

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            playSound('open');
            if (suggestions.length > 0) {
                 // Use the first suggestion if available and user hits enter (optional, but good UX)
                 const bestMatch = suggestions[0];
                 setInputValue(bestMatch);
                 onSearch(bestMatch);
                 onSearchSubmit(bestMatch);
                 setSuggestions([]);
            } else {
                onSearchSubmit(inputValue);
            }
            // Close suggestions on Enter
             setSuggestions([]);
        }
    }

    const handleChange = (e) => {
        const value = e.target.value;
        setInputValue(value);
        onSearch(value);
        playSound('search'); // Typing sound

        if (value.length > 1) {
            const matches = allPokemonNames
                .filter(name => name.toLowerCase().includes(value.toLowerCase()))
                .slice(0, 5); // Limit to 5 suggestions
            setSuggestions(matches);
        } else {
            setSuggestions([]);
        }
    };

    const handleSuggestionClick = (name) => {
        playSound('search'); // Confirm selection sound
        setInputValue(name);
        onSearch(name);
        onSearchSubmit(name); // Trigger global search directly
        setSuggestions([]);
        if (inputRef.current) inputRef.current.focus();
    };

    const handleTypeChange = (e) => {
        playSound('click');
        onFilterType(e.target.value);
    };

    const handleSortChange = (e) => {
        playSound('click');
        onSort(e.target.value);
    };

    return (
        <div className="flex flex-wrap justify-center items-center gap-4 mb-8 bg-gray-800 p-4 border-4 border-gray-900 shadow-[4px_4px_0_0_rgba(0,0,0,0.5)] max-w-4xl w-full mx-auto relative z-40">
            {/* Search Toggle */}
            <div className="relative flex items-center">
                <button 
                    onClick={toggleSearch}
                    className={`p-2 border-2 border-white bg-blue-600 text-white hover:bg-blue-500 transition-colors ${isSearchOpen ? 'bg-blue-800' : ''}`}
                    title="Search"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                </button>
                
                {isSearchOpen && (
                    <div className="relative">
                        <input 
                            ref={inputRef}
                            type="text" 
                            placeholder="SEARCH..." 
                            value={inputValue}
                            onChange={handleChange}
                            onKeyDown={handleKeyDown}
                            className="ml-2 p-2 w-56 bg-gray-100 border-2 border-gray-600 text-xs font-bold uppercase focus:outline-none focus:border-red-500 animate-slide-in-right"
                        />
                        {/* Autocomplete Dropdown */}
                        {suggestions.length > 0 && (
                            <ul className="absolute top-full left-2 right-0 mt-1 bg-white border-2 border-gray-800 shadow-lg max-h-48 overflow-y-auto">
                                {suggestions.map((name) => (
                                    <li 
                                        key={name}
                                        onClick={() => handleSuggestionClick(name)}
                                        className="px-2 py-2 text-xs font-bold uppercase hover:bg-yellow-200 cursor-pointer border-b border-gray-200 last:border-none text-black"
                                    >
                                        {name}
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                )}
            </div>

            {/* Type Filter */}
            <div className="flex items-center gap-2">
                <label className="text-white text-xs uppercase hidden sm:block">Type:</label>
                <select 
                    onChange={handleTypeChange}
                    className="p-2 bg-gray-100 border-2 border-gray-600 text-xs font-bold uppercase focus:outline-none cursor-pointer hover:bg-white"
                >
                    <option value="">ALL</option>
                    <option value="fire">FIRE</option>
                    <option value="water">WATER</option>
                    <option value="grass">GRASS</option>
                    <option value="electric">ELECTRIC</option>
                    <option value="bug">BUG</option>
                    <option value="poison">POISON</option>
                    <option value="flying">FLYING</option>
                    <option value="normal">NORMAL</option>
                </select>
            </div>

            {/* Sort Filter */}
            <div className="flex items-center gap-2">
                <label className="text-white text-xs uppercase hidden sm:block">Sort:</label>
                <select 
                    onChange={handleSortChange}
                    className="p-2 bg-gray-100 border-2 border-gray-600 text-xs font-bold uppercase focus:outline-none cursor-pointer hover:bg-white"
                >
                    <option value="id">ID (1-9)</option>
                    <option value="attack_desc">ATTACK (High)</option>
                    <option value="attack_asc">ATTACK (Low)</option>
                    <option value="name">NAME (A-Z)</option>
                </select>
            </div>
        </div>
    );
}
