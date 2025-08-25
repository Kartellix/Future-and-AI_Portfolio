import React, { useRef, useEffect, useState, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface GalleryProps {
  title?: string;
  images: string[];
}

export const Gallery: React.FC<GalleryProps> = ({
  title = "Gallery",
  images,
}) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [itemsPerView, setItemsPerView] = useState(2);
  const [itemWidth, setItemWidth] = useState(0);

  // Use 1 item per view on mobile (< md), 2 on md+
  const calculateItemsPerView = useCallback(() => {
    if (typeof window === 'undefined') return 2;
    return window.innerWidth < 768 ? 1 : 2; // Tailwind md breakpoint ~768px
  }, []);

  // Calculate item width based on itemsPerView
  const calculateItemWidth = useCallback(() => {
    if (!scrollContainerRef.current) return 0;
    
    const container = scrollContainerRef.current;
    const containerWidth = container.offsetWidth;
    const gap = 16; // 16px gap between items
    const perView = calculateItemsPerView();
    const totalGaps = gap * (perView - 1);
    const availableWidth = containerWidth - totalGaps;
    
    return availableWidth / perView;
  }, [calculateItemsPerView]);

  // Create infinite scroll array - duplicate count based on items per view
  const duplicateCount = itemsPerView;
  const infiniteImages = [
    ...images.slice(-duplicateCount),
    ...images,
    ...images,
    ...images,
    ...images.slice(0, duplicateCount)
  ];

  const startIndex = duplicateCount + images.length;

  // Handle window resize
  useEffect(() => {
    const handleResize = () => {
      setTimeout(() => {
        const perView = calculateItemsPerView();
        setItemsPerView(perView);
        const newItemWidth = calculateItemWidth();
        setItemWidth(newItemWidth);
      }, 100);
    };

    handleResize(); // Initial calculation
    window.addEventListener('resize', handleResize);
    
    return () => window.removeEventListener('resize', handleResize);
  }, [calculateItemWidth, calculateItemsPerView]);

  // Initialize scroll position
  useEffect(() => {
    if (scrollContainerRef.current && images.length > 0 && itemWidth > 0) {
      const container = scrollContainerRef.current;
      const gap = 16;
      
      container.style.scrollBehavior = 'auto';
      container.scrollLeft = startIndex * (itemWidth + gap);
      container.style.scrollBehavior = 'smooth';
    }
  }, [images, startIndex, itemWidth]);

  const handleScroll = () => {
    if (!scrollContainerRef.current || isTransitioning || images.length === 0 || itemWidth === 0) return;

    const container = scrollContainerRef.current;
    const scrollLeft = container.scrollLeft;
    const gap = 16;
    const itemWithGap = itemWidth + gap;
    const maxScroll = (infiniteImages.length - 1) * itemWithGap;

    // Check if we need to jump to maintain infinite illusion
    if (scrollLeft <= duplicateCount * itemWithGap) {
      setIsTransitioning(true);
      container.style.scrollBehavior = 'auto';
      container.scrollLeft = scrollLeft + (images.length * 2 * itemWithGap);
      container.style.scrollBehavior = 'smooth';
      setTimeout(() => setIsTransitioning(false), 50);
    } else if (scrollLeft >= maxScroll - (duplicateCount + 1) * itemWithGap) {
      setIsTransitioning(true);
      container.style.scrollBehavior = 'auto';
      container.scrollLeft = scrollLeft - (images.length * 2 * itemWithGap);
      container.style.scrollBehavior = 'smooth';
      setTimeout(() => setIsTransitioning(false), 50);
    }
  };

  const scrollByAmount = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current && !isTransitioning && itemWidth > 0) {
      const container = scrollContainerRef.current;
      const gap = 16;
      const scrollAmount = direction === 'left' ? -(itemWidth + gap) : (itemWidth + gap);
      
      container.scrollBy({ left: scrollAmount, behavior: "smooth" });
      
      setTimeout(handleScroll, 400);
    }
  };

  const scrollLeft = () => scrollByAmount('left');
  const scrollRight = () => scrollByAmount('right');

  return (
    <section className="relative bg-gradient-to-b from-purple-50 to-white py-8 sm:py-12 lg:py-16 xl:py-20 overflow-hidden">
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

      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 xl:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            {title}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"></div>
        </div>

        <div className="relative flex items-center">
          {/* Left Arrow - Now visible on all devices */}
          <button
            onClick={scrollLeft}
            disabled={isTransitioning}
            className="hidden md:flex flex-shrink-0 mr-2 lg:mr-4 bg-slate-700 text-white shadow-lg rounded-full p-2 lg:p-3 hover:bg-slate-600 transition-all duration-200 hover:scale-110 disabled:opacity-50 disabled:cursor-not-allowed z-20"
          >
            <ChevronLeft className="w-4 h-4 lg:w-6 lg:h-6" />
          </button>

          {/* Scrollable container */}
          <div
            ref={scrollContainerRef}
            className="flex overflow-x-auto overflow-y-hidden gap-4 pb-2 scroll-smooth flex-1"
            style={{ 
              scrollbarWidth: 'none', 
              msOverflowStyle: 'none',
              WebkitOverflowScrolling: 'touch'
            }}
            onScroll={handleScroll}
          >
            <style jsx>{`
              div::-webkit-scrollbar {
                display: none;
              }
            `}</style>
            
            {infiniteImages.map((image, index) => (
              <div
                key={`${image}-${index}`}
                className="flex-shrink-0 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                style={{ 
                  width: itemWidth > 0 ? `${itemWidth}px` : 'auto',
                  minWidth: '250px' // Fallback minimum width
                }}
              >
                <img
                  src={image}
                  alt={`Gallery image ${(index % images.length) + 1}`}
                  className="w-full h-80 sm:h-96 md:h-64 lg:h-72 xl:h-80 object-cover"
                  draggable={false}
                  loading="lazy"
                />
              </div>
            ))}
          </div>

          {/* Right Arrow - Now visible on all devices */}
          <button
            onClick={scrollRight}
            disabled={isTransitioning}
            className="hidden md:flex flex-shrink-0 ml-2 lg:ml-4 bg-slate-700 text-white shadow-lg rounded-full p-2 lg:p-3 hover:bg-slate-600 transition-all duration-200 hover:scale-110 disabled:opacity-50 disabled:cursor-not-allowed z-20"
          >
            <ChevronRight className="w-4 h-4 lg:w-6 lg:h-6" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Gallery;