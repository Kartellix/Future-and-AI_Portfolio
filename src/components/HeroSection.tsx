import React from 'react';

interface HeroSectionProps {
  title: string;
  subtitle: string;
  ctaText: string;
  ctaLink: string;
  heroImage: string;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ 
  subtitle, 
  ctaText, 
  ctaLink, 
  heroImage 
}) => {
  return (
    <section className="bg-gradient-to-br from-primary-800 via-primary-700 to-primary-900 relative min-h-screen flex items-center overflow-hidden">
      {/* Subtle background elements */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary-600/5 to-transparent"></div>
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 md:py-20 grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 md:gap-16 items-center relative z-10">
        {/* Content */}
        <div className="space-y-6 sm:space-y-8 animate-fade-in text-center lg:text-left">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-montserrat font-black leading-tight">
            <span className="text-white">Master The</span>
            <br />
            <span className="bg-gradient-to-r from-accent-orange to-accent-pink bg-clip-text text-transparent">AI </span>
            <span className="text-white">Revolution</span>
          </h1>
          
          <p className="text-white/90 text-base sm:text-lg md:text-xl font-montserrat max-w-2xl leading-relaxed mx-auto lg:mx-0">
            {subtitle}
          </p>
          
          <button 
            onClick={() => window.open(ctaLink, '_self')}
            className="group bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 sm:px-8 md:px-10 py-3 sm:py-4 rounded-xl font-montserrat font-bold text-base sm:text-lg transition-all duration-500 transform hover:scale-105 hover:shadow-2xl relative overflow-hidden w-full sm:w-auto"
          >
            <span className="relative z-10">{ctaText}</span>
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          </button>
          
          {/* Hero Image - Mobile Only (after button) */}
          <div className="relative animate-scale-in lg:hidden mt-8">
            <div className="absolute inset-0 bg-gradient-to-r from-accent-orange/20 to-accent-pink/20 rounded-2xl blur-xl transform rotate-3"></div>
            <img 
              src={heroImage}
              alt="AI Revolution Illustration"
              className="relative w-full h-auto max-h-[280px] sm:max-h-[320px] object-cover rounded-2xl shadow-2xl transform hover:scale-105 transition-transform duration-700"
            />
          </div>
        </div>

        {/* Hero Image - Desktop Only */}
        <div className="relative animate-scale-in hidden lg:block">
          <div className="absolute inset-0 bg-gradient-to-r from-accent-orange/20 to-accent-pink/20 rounded-2xl blur-xl transform rotate-3"></div>
          <img 
            src={heroImage}
            alt="AI Revolution Illustration"
            className="relative w-full h-auto object-cover rounded-2xl shadow-2xl transform hover:scale-105 transition-transform duration-700"
          />
        </div>
      </div>
    </section>
  );
};