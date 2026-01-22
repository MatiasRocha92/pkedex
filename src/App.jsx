import { useState, useEffect, useMemo } from 'react'
import PokemonCard from './components/PokemonCard'
import PixelModal from './components/PixelModal'
import ControlsBar from './components/ControlsBar'
import PokeLoader from './components/PokeLoader'
import titleImg from './assets/img/titulo.png'
import bgWallpaper from './assets/img/Bit Pokemon Wallpaper 8bit Day Set.png'

function App() {
  const [pokemonList, setPokemonList] = useState([])
  const [selectedPokemon, setSelectedPokemon] = useState(null)
  const [globalSearchResult, setGlobalSearchResult] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [errorInfo, setErrorInfo] = useState(null)
  const [allPokemonNames, setAllPokemonNames] = useState([]);
  
  // Filter States
  const [searchQuery, setSearchQuery] = useState('')
  const [filterType, setFilterType] = useState('')
  const [sortBy, setSortBy] = useState('id')

  const BASE_URL = "https://pokeapi.co/api/v2/pokemon?limit=36"

  const fetchPokemonList = async () => {
    try {
      const response = await fetch(BASE_URL)
      const data = await response.json()
      
      const promises = data.results.map(async (pokemon) => {
        const res = await fetch(pokemon.url)
        return await res.json()
      })

      const results = await Promise.all(promises)
      setPokemonList(results)
    } catch (error) {
      console.error('ERROR CON EL FETCH DE POKEMONES', error)
    }  
  }

  const fetchAllNames = async () => {
      try {
          const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=2000');
          const data = await response.json();
          setAllPokemonNames(data.results.map(p => p.name));
      } catch (error) {
          console.error('Error fetching names', error);
      }
  }

  useEffect(() => {
    fetchPokemonList()
    fetchAllNames()
  }, [])

  const handleGlobalSearch = async (query) => {
    if (!query) return;

    // Check if we already have it locally
    const localMatch = pokemonList.find(p => p.name.toLowerCase() === query.toLowerCase());
    if (localMatch) {
       // Local match already shown by filter
       setGlobalSearchResult(null); // Ensure we show local grid
       return;
    }

    setIsLoading(true);
    setGlobalSearchResult(null);
    setErrorInfo(null);
    setSearchQuery(query); // Sync input

    try {
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${query.toLowerCase()}`);
        if (!response.ok) throw new Error('Pokemon not found');
        const data = await response.json();
        setGlobalSearchResult(data);
    } catch (err) {
        setErrorInfo(`POKEMON "${query.toUpperCase()}" NOT FOUND IN GLOBAL DB`);
    } finally {
        setIsLoading(false);
    }
  }

  // Derived state for filtering and sorting
  const filteredPokemon = useMemo(() => {
    // If we have a global search result, showing THAT is the priority
    if (globalSearchResult) {
        return [globalSearchResult];
    }

    let result = [...pokemonList];

    // 1. Search Filter
    if (searchQuery) {
      result = result.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()));
    }

    // 2. Type Filter
    if (filterType) {
      result = result.filter(p => p.types.some(t => t.type.name === filterType));
    }

    // 3. Sorting
    switch (sortBy) {
      case 'name':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'attack_desc':
        result.sort((a, b) => b.stats[1].base_stat - a.stats[1].base_stat);
        break;
      case 'attack_asc':
        result.sort((a, b) => a.stats[1].base_stat - b.stats[1].base_stat);
        break;
      case 'id':
      default:
        result.sort((a, b) => a.id - b.id);
        break;
    }

    return result;
  }, [pokemonList, searchQuery, filterType, sortBy, globalSearchResult]);

  const clearGlobalSearch = () => {
    setGlobalSearchResult(null);
    setSearchQuery('');
    setErrorInfo(null);
  }

  return (
    <div 
        className="min-h-screen py-8 px-4 flex flex-col items-center bg-cover bg-center bg-no-repeat bg-fixed"
        style={{ backgroundImage: `url("${bgWallpaper}")` }}
    > 
      <div className="mb-6">
        <img 
            src={titleImg} 
            alt="Pokemon Demo Title" 
            className="w-full max-w-lg mx-auto drop-shadow-[4px_4px_0_rgba(0,0,0,0.5)]"
        />
      </div>

      <ControlsBar 
        onSearch={(val) => {
            setSearchQuery(val);
            if (!val) setGlobalSearchResult(null); // Clear global if input cleared
            setErrorInfo(null);
        }}
        onFilterType={setFilterType} 
        onSort={setSortBy} 
        onSearchSubmit={handleGlobalSearch}
        allPokemonNames={allPokemonNames}
      />
      
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-6 gap-6 max-w-screen-2xl mx-auto'>
        {isLoading ? (
            <div className="col-span-full flex flex-col items-center justify-center py-12 gap-4">
                <PokeLoader size="large" />
                <span className="text-white font-bold text-xl animate-pulse tracking-widest">SEARCHING...</span>
            </div>
        ) : errorInfo ? (
            <div className="col-span-full flex flex-col items-center gap-4">
                <div className="text-red-500 font-bold text-2xl bg-black p-4 border-4 border-red-500">
                    {errorInfo}
                </div>
                <button onClick={clearGlobalSearch} className="bg-white text-black font-bold px-4 py-2 border-4 border-black hover:bg-gray-200">
                    CLEAR SEARCH
                </button>
            </div>
        ) : filteredPokemon.length > 0 ? (
          filteredPokemon.map((pokemon) => (
            <PokemonCard 
              key={pokemon.id} 
              pokemonData={pokemon}
              onClick={setSelectedPokemon}
            />
          ))
        ) : (
          <div className="col-span-full text-center text-white font-bold text-xl mt-8">
             {/* If we are searching and have no local results, the user likely used autocomplete or is typing. 
                 The ControlsBar suggestions cover the UX, so we can keep this simple. */}
             {searchQuery ? `PRESS ENTER TO SEARCH FOR "${searchQuery.toUpperCase()}"` : 'NO POKEMON FOUND...'}
          </div>
        )}
      </div>

      <PixelModal 
        pokemon={selectedPokemon} 
        onClose={() => setSelectedPokemon(null)}
        onNavigate={setSelectedPokemon} 
      />
    </div>
  )
}

export default App
