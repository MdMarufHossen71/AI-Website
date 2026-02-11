
import React, { useState, useEffect } from 'react';

const Hero: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Get relative movement from center of screen (-0.5 to 0.5)
      const x = (e.clientX / window.innerWidth) - 0.5;
      const y = (e.clientY / window.innerHeight) - 0.5;
      setMousePos({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Dynamic Background Elements with Parallax */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 overflow-hidden">
        <div 
          className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-brand-500/20 rounded-full blur-[120px] animate-blob filter transition-transform duration-700 ease-out"
          style={{ transform: `translate(${mousePos.x * 40}px, ${mousePos.y * 40}px)` }}
        ></div>
        <div 
          className="absolute top-1/3 right-1/4 w-[350px] h-[350px] bg-purple-500/10 rounded-full blur-[120px] animate-blob animation-delay-2000 filter transition-transform duration-1000 ease-out"
          style={{ transform: `translate(${mousePos.x * -60}px, ${mousePos.y * -60}px)` }}
        ></div>
        <div 
          className="absolute bottom-1/4 left-1/3 w-[300px] h-[300px] bg-blue-500/10 rounded-full blur-[120px] animate-blob animation-delay-4000 filter transition-transform duration-500 ease-out"
          style={{ transform: `translate(${mousePos.x * 30}px, ${mousePos.y * -30}px)` }}
        ></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
        {/* Decorative Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-brand-400 text-xs font-bold uppercase tracking-widest mb-8 animate-in fade-in slide-in-from-top-4 duration-1000">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-500"></span>
          </span>
          Next-Gen Marketing Solutions
        </div>

        <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 bg-gradient-to-r from-white via-brand-100 to-brand-400 bg-clip-text text-transparent leading-[1.1] animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-200">
          Scaling Brands with <br /> Precision & Intelligence
        </h1>
        
        <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-500">
          I combine data-driven performance marketing with cutting-edge AI insights to deliver exceptional ROI for global enterprises and startups alike.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-700">
          <a href="#projects" className="px-8 py-4 bg-brand-600 hover:bg-brand-500 text-white rounded-full font-semibold transition-all shadow-lg shadow-brand-900/20 w-full sm:w-auto hover:scale-105 active:scale-95">
            View My Work
          </a>
          <a href="#strategy" className="px-8 py-4 bg-white/5 border border-white/10 hover:bg-white/10 text-white rounded-full font-semibold transition-all w-full sm:w-auto backdrop-blur-sm hover:border-white/20">
            AI Strategy Lab
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
