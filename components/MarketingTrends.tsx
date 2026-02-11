
import React, { useEffect, useState } from 'react';
import { getMarketingTrends } from '../services/geminiService';
import { MarketingTrend } from '../types';

const MarketingTrends: React.FC = () => {
  const [trends, setTrends] = useState<MarketingTrend[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTrends = async () => {
      try {
        const data = await getMarketingTrends();
        setTrends(data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchTrends();
  }, []);

  return (
    <section className="py-24 bg-gray-900/50 relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-brand-500/5 blur-[120px] -z-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-[2px] bg-brand-500"></div>
              <span className="text-brand-400 text-xs font-bold uppercase tracking-widest">Market Intelligence</span>
            </div>
            <h2 className="text-4xl font-display font-bold text-white">Live Industry Trends</h2>
            <p className="text-gray-400 mt-2">Powered by Gemini Real-time Search Grounding</p>
          </div>
          <div className="flex items-center gap-3 px-4 py-2 bg-white/5 rounded-full border border-white/10 text-xs font-semibold text-brand-400 whitespace-nowrap">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-500"></span>
            </span>
            System Online & Syncing
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-72 bg-white/5 rounded-3xl animate-pulse border border-white/5"></div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {trends.map((trend, idx) => (
              <div 
                key={idx} 
                className="group relative p-8 bg-gray-900/40 border border-white/10 rounded-3xl transition-all duration-500 ease-out hover:-translate-y-2 hover:bg-gray-800/40 hover:border-brand-500/40 hover:shadow-[0_25px_50px_-12px_rgba(14,165,233,0.25)] cursor-default"
              >
                {/* Accent line on hover */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-gradient-to-r from-transparent via-brand-500 to-transparent group-hover:w-1/2 transition-all duration-700"></div>

                <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest mb-6 transition-all duration-300 ${
                  trend.relevance === 'High' ? 'bg-red-500/10 text-red-400 group-hover:bg-red-500/20' : 
                  trend.relevance === 'Medium' ? 'bg-amber-500/10 text-amber-400 group-hover:bg-amber-500/20' : 
                  'bg-brand-500/10 text-brand-400 group-hover:bg-brand-500/20'
                }`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${
                    trend.relevance === 'High' ? 'bg-red-500' : 
                    trend.relevance === 'Medium' ? 'bg-amber-500' : 
                    'bg-brand-500'
                  }`}></span>
                  {trend.relevance} Impact
                </div>

                <h3 className="text-xl font-bold mb-4 text-white group-hover:text-brand-400 transition-colors duration-300 leading-snug">
                  {trend.title}
                </h3>
                
                <p className="text-gray-400 text-sm leading-relaxed mb-8 line-clamp-4 group-hover:text-gray-300 transition-colors duration-300">
                  {trend.description}
                </p>

                {trend.sourceUrl && (
                  <div className="mt-auto">
                    <a 
                      href={trend.sourceUrl} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="group/link inline-flex items-center gap-2 text-brand-400 text-xs font-bold uppercase tracking-widest hover:text-brand-300 transition-colors"
                    >
                      Insights
                      <svg className="w-4 h-4 transition-transform duration-300 group-hover/link:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default MarketingTrends;
