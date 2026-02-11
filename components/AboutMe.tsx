
import React from 'react';

const AboutMe: React.FC = () => {
  return (
    <section id="about" className="py-24 border-t border-white/5 relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-brand-500/5 rounded-full blur-[100px] -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <div className="inline-block px-4 py-1.5 bg-brand-500/10 text-brand-400 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
              The Strategist
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 leading-tight">Expertise Driven by <span className="text-brand-500">Innovation</span></h2>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              With over 7 years of experience in the digital marketing landscape, I specialize in architecting multi-channel strategies that don't just generate noise, but drive measurable business outcomes. 
            </p>
            <p className="text-gray-400 text-lg mb-10 leading-relaxed">
              My approach is rooted in the belief that the future of marketing lies at the intersection of human intuition and algorithmic precision. I help brands navigate the complexity of modern growth through relentless optimization and forward-thinking technology.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-brand-500/30 transition-all">
                <div className="w-10 h-10 bg-brand-600/20 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-brand-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <h4 className="text-white font-bold mb-2 text-xl">Data Mastery</h4>
                <p className="text-gray-500 text-sm leading-relaxed">Deep analysis using GA4, Looker Studio, and SQL to find hidden growth opportunities within complex datasets.</p>
              </div>
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-brand-500/30 transition-all">
                <div className="w-10 h-10 bg-purple-600/20 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h4 className="text-white font-bold mb-2 text-xl">AI Integration</h4>
                <p className="text-gray-500 text-sm leading-relaxed">Leveraging LLMs and predictive modeling to scale creative production and automate high-performance bidding strategies.</p>
              </div>
            </div>
          </div>
          
          <div className="order-1 lg:order-2 relative">
            <div className="relative z-10 aspect-square bg-brand-600/10 rounded-3xl overflow-hidden border border-brand-500/20 shadow-2xl group">
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop" 
                alt="Professional Headshot" 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100" 
              />
              <div className="absolute inset-0 bg-brand-600/10 mix-blend-overlay group-hover:opacity-0 transition-opacity"></div>
            </div>
            
            {/* Experience Badge */}
            <div className="absolute -bottom-6 -right-6 p-8 bg-gray-900 border border-white/10 rounded-2xl shadow-2xl z-20 animate-in fade-in slide-in-from-right-4 duration-1000">
              <div className="flex items-baseline gap-1">
                <span className="text-5xl font-display font-bold text-white leading-none">7+</span>
                <span className="text-brand-500 text-2xl font-bold">Years</span>
              </div>
              <div className="text-gray-500 text-sm mt-1 font-medium uppercase tracking-wider">Expertise</div>
            </div>
            
            {/* Decorative dots */}
            <div className="absolute -top-4 -right-4 w-24 h-24 grid grid-cols-4 gap-2 opacity-20 -z-10">
              {[...Array(16)].map((_, i) => (
                <div key={i} className="w-1.5 h-1.5 bg-brand-500 rounded-full"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
