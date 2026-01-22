import React, { useEffect, useState } from 'react';
import { useRetroAudio } from '../hooks/useRetroAudio';
import { getTypeStyles } from '../utils/typeColors';

export default function PixelModal({ pokemon, onClose, onNavigate }) {
    const [speciesData, setSpeciesData] = useState(null);
    const [evolutionChain, setEvolutionChain] = useState([]);
    const { playSound, playCry } = useRetroAudio();

    useEffect(() => {
        if (pokemon) {
            playSound('open');
            setSpeciesData(null); // Reset
            setEvolutionChain([]); // Reset

            fetch(`https://pokeapi.co/api/v2/pokemon-species/${pokemon.id}`)
                .then(res => res.json())
                .then(data => {
                    setSpeciesData(data);
                    // Fetch Evolution Chain
                    if (data.evolution_chain?.url) {
                        fetch(data.evolution_chain.url)
                            .then(res => res.json())
                            .then(evoData => {
                                const chain = [];
                                let current = evoData.chain;
                                
                                // Traverse chain
                                while (current) {
                                    const speciesName = current.species.name;
                                    const speciesUrl = current.species.url; // https://pokeapi.co/api/v2/pokemon-species/1/
                                    const id = speciesUrl.split('/').filter(Boolean).pop();
                                    
                                    chain.push({
                                        name: speciesName,
                                        id: id,
                                        image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`
                                    });

                                    // Move to next evolution (assuming linear for simplicity, or taking first branch)
                                    // A lot of Pokemon have linear, Eevee has many. 
                                    // For this Retro Pokedex, we might just take the first path or try to handle branching?
                                    // Let's stick to linear/first branch for now to keep UI simple or handle basic array
                                    current = current.evolves_to[0];
                                }
                                setEvolutionChain(chain);
                            });
                    }
                });
        }
    }, [pokemon, playSound]);

    const handleClose = () => {
        playSound('close');
        onClose();
    };

    const handleEvolutionClick = async (evoName) => {
        if (evoName === pokemon.name) return;
        
        try {
            // We need full pokemon data to switch
            const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${evoName}`);
            if (!response.ok) throw new Error('Pokemon not found');
            const data = await response.json();
            
            playSound('click');
            if (onNavigate) {
                onNavigate(data);
            }
        } catch (error) {
            console.error('Failed to navigate to evolution:', error);
        }
    };

    if (!pokemon) return null;

    const flavorText = speciesData?.flavor_text_entries?.find(entry => entry.language.name === 'en')?.flavor_text?.replace(/\f/g, ' ') || "Analyzing Pokemon Data...";
    const cryUrl = pokemon.cries?.latest || pokemon.cries?.legacy;

    return (
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center p-4 z-50 animate-fade-in backdrop-blur-md overflow-y-auto" onClick={handleClose}>
            {/* INCREASED MAX-WIDTH to 6xl and adjusted scaling */}
            <div 
                className="flex flex-col xl:flex-row max-w-6xl w-full items-center justify-center gap-0 xl:gap-4 select-none pointer-events-auto my-auto scale-90 sm:scale-100"
                onClick={e => e.stopPropagation()}
            >
                {/* LEFT PANEL */}
                <div className="bg-red-600 border-x-4 border-t-4 border-b-8 border-red-900 rounded-l-lg rounded-br-[80px] p-8 w-full xl:w-[500px] shadow-[10px_10px_20px_rgba(0,0,0,0.5)] relative flex flex-col min-h-[600px]">
                    {/* Top Lights */}
                    <div className="flex gap-6 mb-8 items-start">
                        {/* Main Lens */}
                        <div className="w-24 h-24 rounded-full bg-blue-400 border-4 border-white shadow-[inset_-5px_-5px_15px_rgba(0,0,0,0.5)] ring-4 ring-gray-300 relative overflow-hidden">
                            <div className="absolute top-4 left-4 w-8 h-8 bg-white/60 rounded-full blur-[2px]"></div>
                        </div>
                        {/* Small Lights */}
                        <div className="flex gap-3 mt-2">
                             <div className="w-5 h-5 rounded-full bg-red-700 border-2 border-black"></div>
                             <div className="w-5 h-5 rounded-full bg-yellow-400 border-2 border-black"></div>
                             <div className="w-5 h-5 rounded-full bg-green-500 border-2 border-black"></div>
                        </div>
                    </div>

                    {/* Main Screen Container */}
                    <div className="bg-gray-200 p-8 rounded-bl-[60px] border-4 border-gray-700 shadow-inner relative mb-6">
                         <div className="bg-white border-4 border-gray-800 h-64 flex items-center justify-center relative shadow-inner">
                            {/* Cry Button on Screen */}
                             {cryUrl && (
                                <button 
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        playCry(cryUrl);
                                    }}
                                    className="absolute bottom-3 right-3 p-2 text-gray-800 hover:text-black hover:scale-110 transition-transform bg-gray-100/50 rounded-full"
                                    title="Play Cry"
                                >
                                    <span className="text-2xl">🔊</span>
                                </button>
                            )}
                            <img 
                                src={pokemon.sprites.front_default} 
                                alt={pokemon.name} 
                                className="w-56 h-56 object-contain pixelated rendering-pixelated animate-bounce-slow" 
                            />
                         </div>
                         <div className="flex justify-between items-center mt-4 px-2">
                            <div className="w-4 h-4 bg-red-600 rounded-full animate-pulse"></div>
                            <div className="flex gap-3">
                                <span className="w-10 h-2 bg-black rounded-full"></span>
                                <span className="w-10 h-2 bg-black rounded-full"></span>
                                <span className="w-10 h-2 bg-black rounded-full"></span>
                            </div>
                         </div>
                    </div>

                    {/* Bottom Controls */}
                    <div className="flex justify-between items-center mt-auto px-4 pb-4">
                        <button onClick={() => playSound('click')} className="w-12 h-12 rounded-full bg-gray-800 shadow-md active:scale-95 transition-transform"></button>
                         <div className="flex gap-6">
                             <button onClick={() => playSound('click')} className="w-20 h-4 bg-red-800 rounded-full border border-black shadow-sm active:translate-y-1"></button>
                             <button onClick={() => playSound('click')} className="w-20 h-4 bg-blue-800 rounded-full border border-black shadow-sm active:translate-y-1"></button>
                         </div>
                         {/* D-Pad Decoration (Interactive) */}
                         <div className="w-24 h-24 relative hover:scale-[1.02] active:scale-[0.98] transition-transform cursor-pointer" onClick={() => playSound('click')}>
                             <div className="absolute top-0 left-1/3 w-1/3 h-full bg-gray-800 shadow-md rounded-sm"></div>
                             <div className="absolute top-1/3 left-0 w-full h-1/3 bg-gray-800 shadow-md rounded-sm"></div>
                             <div className="absolute top-1/3 left-1/3 w-1/3 h-1/3 bg-gray-700/50 rounded-full"></div>
                         </div>
                    </div>
                </div>

                {/* HINGE (Desktop only) */}
                <div className="hidden xl:flex flex-col items-center justify-center h-[550px] w-12 bg-red-800 border-x-4 border-red-900 z-10 rounded-lg mx-[-6px]">
                     <div className="w-full h-full border-t-2 border-b-2 border-red-900/50 bg-gradient-to-r from-red-900 via-red-700 to-red-900"></div>
                </div>

                {/* RIGHT PANEL */}
                <div className="bg-red-600 border-x-4 border-b-4 border-t-8 border-red-900 rounded-r-lg rounded-bl-[80px] p-8 w-full xl:w-[500px] shadow-[10px_10px_20px_rgba(0,0,0,0.5)] flex flex-col relative mt-[-20px] xl:mt-0 pt-16 xl:pt-8 min-h-[600px]">
                    {/* Info Screen */}
                    <div className="bg-gray-800 p-2 rounded-md mb-8 shadow-lg">
                        <div className="bg-green-900 text-green-100 p-6 font-mono text-sm leading-relaxed h-40 overflow-y-auto shadow-[inset_0_0_20px_rgba(0,0,0,0.8)] border border-green-800">
                             <p className="mb-4 font-bold uppercase text-lg">{pokemon.name} - #{String(pokemon.id).padStart(3,'0')}</p>
                             <p className="text-base">{flavorText}</p>
                        </div>
                    </div>

                    {/* Evolution Chain Display */}
                    {evolutionChain.length > 0 && (
                        <div className="mb-6">
                            <h3 className="text-red-900 font-bold uppercase mb-2 text-xs tracking-widest border-b-2 border-red-800/20 pb-1">Evolution Chain</h3>
                            <div className="flex items-center justify-between bg-gray-200/50 p-2 rounded-lg border-2 border-gray-400 shadow-inner overflow-x-auto gap-2">
                                {evolutionChain.map((evo, index) => (
                                    <React.Fragment key={evo.id}>
                                        <div 
                                            className={`flex flex-col items-center cursor-pointer hover:bg-white/50 p-1 rounded transition-colors ${evo.name === pokemon.name ? 'ring-2 ring-yellow-400 bg-white' : 'opacity-70 hover:opacity-100'}`}
                                            onClick={() => handleEvolutionClick(evo.name)}
                                        >
                                            <img src={evo.image} alt={evo.name} className="w-12 h-12 rendering-pixelated" />
                                            <span className="text-[10px] font-bold uppercase text-gray-700">{evo.name}</span>
                                        </div>
                                        {index < evolutionChain.length - 1 && (
                                            <div className="text-gray-400 font-bold">→</div>
                                        )}
                                    </React.Fragment>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Types & Stats */}
                    <div className="flex gap-4 mb-6">
                         {pokemon.types.map(t => {
                             const style = getTypeStyles(t.type.name);
                             return (
                                 <div key={t.type.name} className={`${style.bg} ${style.text} px-4 py-2 uppercase font-bold text-sm border-2 border-black/20 rounded-md`}>
                                     {t.type.name}
                                 </div>
                             )
                         })}
                    </div>
                    
                    <div className="bg-gray-800 p-4 rounded-md text-white text-xs space-y-2">
                        {pokemon.stats.map(stat => (
                            <div key={stat.stat.name} className="flex justify-between items-center">
                                <span className="uppercase text-gray-400 font-bold tracking-wider">{stat.stat.name.replace('special-', 'sp.')}</span>
                                <span className="text-yellow-400 font-bold text-sm">{stat.base_stat}</span>
                            </div>
                        ))}
                    </div>
                    
                    {/* Close Button (Hardware style) */}
                    <div className="mt-auto flex justify-end">
                        <button 
                            onClick={handleClose}
                            className="bg-yellow-400 text-black font-bold uppercase text-sm px-8 py-4 rounded-full border-b-4 border-yellow-600 active:border-b-0 active:translate-y-1 transition-all shadow-lg hover:bg-yellow-300"
                        >
                            CLOSE
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
