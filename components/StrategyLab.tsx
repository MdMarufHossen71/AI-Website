
import React, { useState } from 'react';
import { generateStrategy } from '../services/geminiService';

const StrategyLab: React.FC = () => {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!input.trim()) return;
    setLoading(true);
    setResult(null);
    try {
      const strategy = await generateStrategy(input);
      setResult(strategy);
    } catch (e) {
      console.error(e);
      setResult("Oops! The strategic brain took a nap. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="strategy" className="py-24 bg-brand-950/20 border-y border-white/5">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-display font-bold mb-4">AI Strategy Lab</h2>
          <p className="text-gray-400">Input your business details and let my specialized AI model brainstorm a high-level growth strategy using Deep Thinking.</p>
        </div>

        <div className="bg-gray-900 border border-white/10 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/10 text-purple-400 text-xs font-bold border border-purple-500/20">
              <svg className="w-3 h-3 animate-spin" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
              Thinking Model v3 Pro
            </span>
          </div>

          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Tell me about your business, target audience, and main marketing challenge..."
            className="w-full bg-black/30 border border-white/10 rounded-2xl p-6 text-white placeholder-gray-600 focus:outline-none focus:border-brand-500 min-h-[160px] transition-all"
          />

          <div className="mt-6 flex justify-end">
            <button
              onClick={handleGenerate}
              disabled={loading || !input.trim()}
              className="px-8 py-4 bg-brand-600 hover:bg-brand-500 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-full font-bold transition-all flex items-center gap-2"
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Processing Strategy...
                </>
              ) : 'Analyze & Strategize'}
            </button>
          </div>

          {result && (
            <div className="mt-10 p-8 bg-white/5 border border-white/10 rounded-2xl animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h4 className="text-xl font-bold mb-4 text-brand-400">Strategic Recommendations:</h4>
              <div className="prose prose-invert max-w-none text-gray-300 leading-relaxed whitespace-pre-wrap">
                {result}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default StrategyLab;
