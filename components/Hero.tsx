
import React, { useState, useEffect } from 'react';

const Hero: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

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
    <section 
      className="relative pt-32 pb-20 overflow-hidden min-h-[90vh] flex items-center justify-center"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      {/* Dynamic Background Elements with Layered Parallax */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
        {/* Spotlight Glow following cursor */}
        <div 
          className="absolute w-[600px] h-[600px] bg-brand-500/10 rounded-full blur-[120px] transition-opacity duration-1000 ease-in-out"
          style={{ 
            left: `${(mousePos.x + 0.5) * 100}%`, 
            top: `${(mousePos.y + 0.5) * 100}%`,
            transform: 'translate(-50%, -50%)',
            opacity: isHovering ? 0.8 : 0
          }}
        ></div>

        {/* Parallax Blobs */}
        <div 
          className="absolute top-1/4 left-1/4 transition-transform duration-1000 ease-out"
          style={{ transform: `translate(${mousePos.x * 60}px, ${mousePos.y * 60}px)` }}
        >
          <div className="w-[450px] h-[450px] bg-brand-500/20 rounded-full blur-[120px] animate-blob filter"></div>
        </div>

        <div 
          className="absolute top-1/3 right-1/4 transition-transform duration-[1.5s] ease-out"
          style={{ transform: `translate(${mousePos.x * -80}px, ${mousePos.y * -80}px)` }}
        >
          <div className="w-[400px] h-[400px] bg-purple-500/10 rounded-full blur-[120px] animate-blob animation-delay-2000 filter"></div>
        </div>

        <div 
          className="absolute bottom-1/4 left-1/3 transition-transform duration-[1.2s] ease-out"
          style={{ transform: `translate(${mousePos.x * 40}px, ${mousePos.y * -50}px)` }}
        >
          <div className="w-[350px] h-[350px] bg-blue-500/10 rounded-full blur-[120px] animate-blob animation-delay-4000 filter"></div>
        </div>
        
        {/* Grid Overlay for technical feel */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gray-950/50 to-gray-950"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        {/* Decorative Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-brand-400 text-xs font-bold uppercase tracking-[0.2em] mb-8 animate-in fade-in slide-in-from-top-4 duration-1000 shadow-xl shadow-brand-500/5">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-500"></span>
          </span>
          Next-Gen Marketing Solutions
        </div>

        <h1 className="text-6xl md:text-8xl font-display font-bold mb-8 tracking-tight leading-[0.95] text-white">
          <span className="block animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">Scaling Brands with</span>
          <span className="bg-gradient-to-r from-brand-400 via-white to-purple-400 bg-clip-text text-transparent animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-400 block pb-4">
            Precision & Intelligence
          </span>
        </h1>
        
        <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-12 leading-relaxed animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-600">
          I combine data-driven performance marketing with cutting-edge AI insights to deliver exceptional ROI for global enterprises and startups alike.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-800">
          <a 
            href="#projects" 
            className="group relative px-10 py-5 bg-brand-600 hover:bg-brand-500 text-white rounded-full font-bold transition-all shadow-2xl shadow-brand-900/40 w-full sm:w-auto overflow-hidden"
          >
            <span className="relative z-10">View My Work</span>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
          </a>
          <a 
            href="#strategy" 
            className="px-10 py-5 bg-white/5 border border-white/10 hover:bg-white/10 text-white rounded-full font-bold transition-all w-full sm:w-auto backdrop-blur-md hover:border-white/20 hover:scale-105 active:scale-95"
          >
            AI Strategy Lab
          </a>
        </div>
        
        {/* Subtle scroll indicator */}
        <div className="absolute bottom-[-100px] left-1/2 -translate-x-1/2 animate-bounce opacity-30">
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  );
};

export default Hero;
