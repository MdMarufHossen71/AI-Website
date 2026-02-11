
import React, { useState, useEffect, useRef } from 'react';

const ScrollToTop: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const scrollTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      // Immediately hide the button when scrolling starts
      setIsVisible(false);

      // Clear existing timeout if user is still scrolling
      if (scrollTimeoutRef.current) {
        window.clearTimeout(scrollTimeoutRef.current);
      }

      // Set a timeout to show the button after scrolling stops
      scrollTimeoutRef.current = window.setTimeout(() => {
        // Only show if we are significantly down the page (> 200px)
        if (window.pageYOffset > 200) {
          setIsVisible(true);
        }
      }, 500); // 500ms delay after scrolling stops
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (scrollTimeoutRef.current) {
        window.clearTimeout(scrollTimeoutRef.current);
      }
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
    // Ensure it hides after clicking
    setIsVisible(false);
  };

  return (
    <button
      onClick={scrollToTop}
      className={`fixed bottom-6 right-24 z-50 w-12 h-12 bg-gray-900/60 backdrop-blur-xl border border-white/10 rounded-full flex items-center justify-center text-brand-400 shadow-2xl transition-all duration-500 transform hover:scale-110 hover:bg-brand-600 hover:text-white hover:border-brand-500 active:scale-95 group ${
        isVisible 
          ? 'opacity-100 translate-y-0 pointer-events-auto scale-100' 
          : 'opacity-0 translate-y-10 pointer-events-none scale-50'
      }`}
      aria-label="Scroll to top"
    >
      <svg 
        className="w-5 h-5 transition-transform duration-300 group-hover:-translate-y-1" 
        fill="none" 
        viewBox="0 0 24 24" 
        stroke="currentColor"
      >
        <path 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          strokeWidth={2.5} 
          d="M5 10l7-7m0 0l7 7m-7-7v18" 
        />
      </svg>
      {/* Subtle outer glow on hover */}
      <div className="absolute inset-0 rounded-full bg-brand-500/0 group-hover:bg-brand-500/20 blur-lg -z-10 transition-all duration-500"></div>
    </button>
  );
};

export default ScrollToTop;
