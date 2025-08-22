import React, { useState } from 'react';

interface AboutSectionProps {
  title: string;
  name: string;
  role: string;
  description: string;
  profileImage: string;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ 
  title, 
  name, 
  role, 
  profileImage
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const newDescription = `A rare blend of technical virtuosity and strategic vision, Nivedan Rathi transforms how enterprises harness AI's potential. From IIT Bombay to pioneering AI-driven quality control at Agrix Labs, and scaling Meesho during its hypergrowth phase, his journey reflects breakthrough innovation at every turn. 

Today, he's the strategic counsel behind AI transformation for industry titans like Kishore Biyani, architecting frameworks that integrate AI into organizational DNA.`; 

  const hiddenContent = `His acclaimed masterclass at NTU Singapore on "The New Value & Skill Stack in the Post-AI World" stands testament to his ability to decode AI's business impact with precision and foresight.

Beyond his 70+ global keynotes, Nivedan leads the "AI Powered Entrepreneurs" community and designs next-generation AI curriculum, pursuing one mission: unlocking unprecedented value at the intersection of human creativity and artificial intelligence.

For leaders seeking to transform AI complexity into competitive advantage, Nivedan brings battle-tested expertise in crafting actionable strategies that deliver measurable impact.`;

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

      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-start">
          {/* Content */}
          <div className="space-y-4 sm:space-y-6 animate-fade-in">
            <h2 className="text-2xl sm:text-3xl font-montserrat font-bold animate-slide-up text-blue-700">
              {title}
            </h2>
            
            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-montserrat font-bold text-gray-900 leading-tight">
              {name}
            </h3>
            
            <div className="inline-block bg-gradient-to-r from-blue-600 to-purple-600 text-white px-3 py-2 sm:px-4 sm:py-2 rounded-full shadow-lg">
              <span className="font-montserrat font-medium text-sm sm:text-base">{role}</span>
            </div>

            <div className="prose prose-gray max-w-none mt-4 sm:mt-6">
              <div className="text-gray-700 text-sm sm:text-base leading-relaxed font-montserrat text-justify">
                <p className="mb-4 whitespace-pre-line">
                  {newDescription}
                  {!isExpanded && (
                    <button
                      onClick={() => setIsExpanded(true)}
                      className="ml-2 text-purple-600 hover:text-purple-700 transition-colors duration-200 font-semibold underline"
                    >
                      read more...
                    </button>
                  )}
                </p>
                {isExpanded && (
                  <div className="animate-fade-in">
                    <p className="whitespace-pre-line mb-4">
                      {hiddenContent}
                    </p>
                    <button
                      onClick={() => setIsExpanded(false)}
                      className="text-purple-600 hover:text-purple-700 transition-colors duration-200 font-semibold underline"
                    >
                      read less...
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Profile Image */}
          <div className="relative animate-scale-in order-last">
            <div className="bg-gradient-to-br from-stone-200 to-stone-100 rounded-3xl p-0 shadow-xl hover:shadow-2xl transition-all duration-300 max-w-sm mx-auto lg:max-w-none overflow-hidden">
              <img 
                src={profileImage}
                alt={name}
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>

        {/* Achievement Badges */}
        <div className="mt-20 animate-fade-in">
          <div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-12 lg:max-w-4xl lg:mx-auto max-w-2xl mx-auto">
              {/* Alumnus */}
              <img
                src="/lovable-uploads/alumnus.jpg"
                alt="Alumnus"
                className="w-28 h-28 sm:w-32 sm:h-32 lg:w-36 lg:h-36 rounded-full object-cover transform hover:scale-110 transition-all duration-300 mx-auto"
                style={{ mixBlendMode: 'multiply', filter: 'contrast(1.2) brightness(1.1)' }}
              />
              
              {/* Ex-Meesho */}
              <img
                src="/lovable-uploads/exmeesho.jpg"
                alt="Ex-Meesho"
                className="w-28 h-28 sm:w-32 sm:h-32 lg:w-36 lg:h-36 rounded-full object-cover transform hover:scale-110 transition-all duration-300 mx-auto"
                style={{ mixBlendMode: 'multiply', filter: 'contrast(1.2) brightness(1.1)' }}
              />
              
              {/* Speaker */}
              <img
                src="/lovable-uploads/speaker.jpg"
                alt="Speaker"
                className="w-28 h-28 sm:w-32 sm:h-32 lg:w-36 lg:h-36 rounded-full object-cover transform hover:scale-110 transition-all duration-300 mx-auto"
                style={{ mixBlendMode: 'multiply', filter: 'contrast(1.2) brightness(1.1)' }}
              />
              
              {/* Angel Investor */}
              <img
                src="/lovable-uploads/angel investor.jpg"
                alt="Angel Investor"
                className="w-28 h-28 sm:w-32 sm:h-32 lg:w-36 lg:h-36 rounded-full object-cover transform hover:scale-110 transition-all duration-300 mx-auto"
                style={{ mixBlendMode: 'multiply', filter: 'contrast(1.2) brightness(1.1)' }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};