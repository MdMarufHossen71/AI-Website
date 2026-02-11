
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
    <section className="py-24 bg-gray-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-3xl font-display font-bold mb-2">Live Industry Trends</h2>
            <p className="text-gray-400">Powered by Gemini Search Grounding</p>
          </div>
          <div className="hidden md:flex items-center gap-2 text-sm text-brand-400 font-medium">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-brand-500"></span>
            </span>
            Real-time Update
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-64 bg-white/5 rounded-2xl animate-pulse"></div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {trends.map((trend, idx) => (
              <div key={idx} className="p-6 bg-white/5 border border-white/10 rounded-2xl hover:border-brand-500/50 transition-all group">
                <div className={`inline-block px-3 py-1 rounded-full text-xs font-semibold mb-4 ${
                  trend.relevance === 'High' ? 'bg-red-500/20 text-red-400' : 
                  trend.relevance === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' : 
                  'bg-brand-500/20 text-brand-400'
                }`}>
                  {trend.relevance} Relevance
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-brand-400 transition-colors">{trend.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">{trend.description}</p>
                {trend.sourceUrl && (
                  <a href={trend.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-brand-400 text-sm font-medium hover:underline inline-flex items-center gap-1">
                    Read more
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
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
