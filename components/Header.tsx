
import React, { useState, useEffect } from 'react';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-black/80 backdrop-blur-md py-4 border-b border-white/5' : 'bg-transparent py-6'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <div className="text-2xl font-display font-bold tracking-tight">
          MarketMaster<span className="text-brand-500">.</span>
        </div>
        
        <nav className="hidden md:flex items-center gap-8">
          <a href="#" className="text-sm font-medium text-gray-300 hover:text-brand-400 transition-colors">Home</a>
          <a href="#projects" className="text-sm font-medium text-gray-300 hover:text-brand-400 transition-colors">Projects</a>
          <a href="#strategy" className="text-sm font-medium text-gray-300 hover:text-brand-400 transition-colors">AI Lab</a>
          <button className="px-5 py-2.5 bg-brand-600 hover:bg-brand-500 text-white rounded-full text-sm font-bold transition-all">
            Get Started
          </button>
        </nav>

        <button className="md:hidden text-gray-300">
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
          </svg>
        </button>
      </div>
    </header>
  );
};

export default Header;
