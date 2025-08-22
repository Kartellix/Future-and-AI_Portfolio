import React, { useState } from 'react';
import { BrandInfo } from '../types';

interface OurClientsProps {
  title?: string;
  brands: BrandInfo[];
}

export const OurClients: React.FC<OurClientsProps> = ({
  title = "Our Clients",
  brands
}) => {
  const [hoveredBrand, setHoveredBrand] = useState<BrandInfo | null>(null);

  return (
    <section className="relative bg-primary-50 py-12 sm:py-16 lg:py-20 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.08]">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="diagonal-lines" patternUnits="userSpaceOnUse" width="80" height="80" patternTransform="rotate(45)">
              <line x1="0" y1="0" x2="0" y2="80" stroke="#9333ea" strokeWidth="1"/>
              <line x1="20" y1="0" x2="20" y2="80" stroke="#9333ea" strokeWidth="1"/>
              <line x1="40" y1="0" x2="40" y2="80" stroke="#9333ea" strokeWidth="1"/>
              <line x1="60" y1="0" x2="60" y2="80" stroke="#9333ea" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#diagonal-lines)"/>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            {title}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"></div>
        </div>
        
        {/* 3x3 Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {brands.map((brand, index) => {
            const sizeClass = brand.name === 'NTU Singapore'
              ? 'h-32 max-w-64'
              : (brand.name === 'Think9' || brand.name === 'Athena')
                ? 'h-30 max-w-48'
                : 'h-16 max-w-40 sm:max-w-44'
             return (
               <div
                 key={index}
                 className="group relative flex items-center justify-center w-full h-28 bg-transparent rounded-lg transition-all duration-300 transform hover:scale-105 cursor-pointer px-4"
                 onMouseEnter={() => setHoveredBrand(brand)}
                 onMouseLeave={() => setHoveredBrand(null)}
               >
                 <img
                   src={brand.logo}
                   alt={`${brand.name} logo`}
                   className={`object-contain opacity-70 group-hover:opacity-100 transition-opacity duration-300 bg-transparent w-auto ${sizeClass}`}
                   style={{ 
                     filter: 'drop-shadow(0 0 0 transparent)',
                     backgroundColor: 'transparent',
                     mixBlendMode: 'darken'
                   }}
                   draggable={false}
                 />
                 <div className={`absolute bottom-full mb-2 w-auto max-w-xs bg-white p-4 rounded-lg shadow-lg z-10 transition-all duration-300 transform-gpu ${hoveredBrand?.name === brand.name ? 'scale-100 opacity-100' : 'scale-95 opacity-0 pointer-events-none'}`}>
                   <div className="flex items-center gap-4 mb-2">
                     <img
                       src={brand.logo}
                       alt={`${brand.name} logo`}
                       className="w-12 h-12 object-contain bg-transparent"
                       style={{ 
                         filter: 'drop-shadow(0 0 0 transparent)',
                         backgroundColor: 'transparent',
                         mixBlendMode: 'darken'
                       }}
                     />
                     <h3 className="text-lg font-montserrat font-bold text-primary-700">
                       {brand.name}
                     </h3>
                   </div>
                   <p className="text-gray-600 leading-relaxed text-sm">
                     {brand.description}
                   </p>
                 </div>
               </div>
             )
           })}
        </div>
      </div>
    </section>
  );
};