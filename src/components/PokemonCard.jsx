import React, { useState } from 'react'
import { useRetroAudio } from '../hooks/useRetroAudio';
import PokeLoader from './PokeLoader';
import { getTypeStyles } from '../utils/typeColors';

export default function PokemonCard({ pokemonData, onClick }) {
    const { playSound } = useRetroAudio();
    const [imageLoaded, setImageLoaded] = useState(false);

    if (!pokemonData) {
        return <div className="p-4 flex justify-center"><PokeLoader /></div>
    }

    const primaryType = pokemonData.types[0].type.name;
    const styles = getTypeStyles(primaryType);

    return (
        <div 
            onClick={() => {
                playSound('click');
                onClick(pokemonData);
            }}
            onMouseEnter={() => playSound('hover')}
            className={`group bg-white border-4 ${styles.border} p-2 cursor-pointer transition-transform hover:-translate-y-2 hover:shadow-[8px_8px_0_0_rgba(0,0,0,0.5)] active:translate-y-0 active:shadow-none min-h-[16rem] flex flex-col`}
        >
            <div className={`${styles.softBg} border-2 border-gray-200 mb-3 relative transition-colors h-40 flex items-center justify-center rounded-sm`}>
                {!imageLoaded && (
                    <div className="absolute inset-0 flex items-center justify-center">
                        <PokeLoader />
                    </div>
                )}
                <img 
                    src={pokemonData.sprites.front_default} 
                    alt={pokemonData.name} 
                    className={`w-full h-full object-contain pixelated rendering-pixelated transition-opacity duration-300 ${imageLoaded ? 'opacity-100' : 'opacity-0'} drop-shadow-md`}
                    onLoad={() => setImageLoaded(true)}
                />
            </div>
            
            <div className="flex flex-col flex-grow px-1">
                <span className="text-[10px] text-gray-500 font-bold block mb-1">No.{String(pokemonData.id).padStart(3, '0')}</span>
                <h2 className="text-sm font-bold capitalize tracking-wide mb-3">{pokemonData.name}</h2>
                
                <div className="flex gap-2 mt-auto">
                    {pokemonData.types.map((t) => {
                        const typeStyle = getTypeStyles(t.type.name);
                        return (
                            <span 
                                key={t.type.name}
                                className={`px-2 py-0.5 text-[10px] uppercase font-bold rounded-sm ${typeStyle.bg} ${typeStyle.text} border-b-2 border-black/20`}
                            >
                                {t.type.name}
                            </span>
                        );
                    })}
                </div>
            </div>
        </div>
    )
}