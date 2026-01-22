import React from 'react';

export default function PokeLoader({ size = "small" }) {
    const sizeClasses = size === "large" ? "w-16 h-16 border-4" : "w-8 h-8 border-2";
    
    return (
        <div className={`relative ${sizeClasses} rounded-full border-gray-900 bg-white animate-spin flex items-center justify-center overflow-hidden shadow-[2px_2px_0_0_rgba(0,0,0,0.2)]`}>
            {/* Red Top Half */}
            <div className="absolute top-0 left-0 right-0 h-1/2 bg-red-600 border-b-2 border-gray-900"></div>
            
            {/* Center Button */}
            <div className="relative z-10 w-1/3 h-1/3 bg-white border-2 border-gray-900 rounded-full"></div>
        </div>
    );
}
