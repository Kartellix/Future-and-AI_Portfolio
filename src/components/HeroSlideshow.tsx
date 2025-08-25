import React from "react";

interface HeroSlideshowProps {
  title: string;
  tagline?: string;
  subtitle: string;
  ctaText: string;
  ctaLink: string;
}

export const HeroSlideshow: React.FC<HeroSlideshowProps> = ({
  title,
  subtitle,
  ctaText,
  ctaLink,
}) => {
  return (
    <section className="relative min-h-[70vh] lg:min-h-[92vh] bg-black flex items-center">
      {/* Desktop Layout */}
      <div className="hidden md:grid grid-cols-2 items-center max-w-7xl mx-auto w-full px-6 lg:px-12 py-12 lg:py-20 gap-10">
        {/* Left Content */}
        <div className="space-y-6 lg:space-y-8">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-montserrat font-black text-white leading-tight animate-fade-in">
            {title}
          </h1>

          <p className="text-white text-lg md:text-xl lg:text-2xl font-montserrat font-medium max-w-2xl leading-relaxed animate-slide-up">
            {subtitle}
          </p>

          <a
            href={ctaLink}
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 py-3 rounded-xl font-montserrat font-bold text-lg transition-transform duration-300 hover:scale-110 shadow-2xl inline-block"
          >
            {ctaText}
          </a>
        </div>
        {/* Desktop Image */}{" "}
        <div className="absolute top-0 right-0 w-1/2 lg:w-1/2 h-full translate-x-4">
          {" "}
          <img
            src="/hero-image.jpg"
            alt="Nivedan Rathi"
            className="w-full h-full object-cover brightness-110 contrast-105"
          />{" "}
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/10 to-transparent"></div>{" "}
        </div>{" "}
      </div>

      {/* Mobile Layout */}
      <div className="md:hidden flex flex-col justify-between items-center text-center w-full min-h-[70vh]">
        {/* Top content */}
        <div className="px-6 pt-12 space-y-6">
          <h1 className="text-3xl sm:text-4xl font-montserrat font-black text-white leading-tight animate-fade-in">
            {title}
          </h1>

          <p className="text-white text-base sm:text-lg font-montserrat font-medium leading-relaxed animate-slide-up">
            {subtitle}
          </p>

          <a
            href={ctaLink}
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-5 py-2 rounded-xl font-montserrat font-bold text-lg transition-transform duration-300 hover:scale-110 shadow-2xl inline-block"
          >
            {ctaText}
          </a>
        </div>

        {/* Full width & height image at bottom */}
        <div className="w-full h-1/2">
          <img
            src="/hero-image-mob.jpg"
            alt="Nivedan Rathi"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
};
