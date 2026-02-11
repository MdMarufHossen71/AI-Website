
import React from 'react';

interface Testimonial {
  name: string;
  company: string;
  quote: string;
  avatar: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Sarah Jenkins',
    company: 'TechFlow SaaS',
    quote: "The AI strategies provided by MarketMaster transformed our ROI in less than 3 months. Their deep understanding of performance marketing is truly world-class.",
    avatar: 'https://i.pravatar.cc/150?u=sarah'
  },
  {
    name: 'Mark Thompson',
    company: 'Apex Solutions',
    quote: "Their data-driven approach is second to none. We've seen a 45% increase in lead quality and a significant reduction in our customer acquisition cost.",
    avatar: 'https://i.pravatar.cc/150?u=mark'
  },
  {
    name: 'Elena Rodriguez',
    company: 'EcoSpark',
    quote: "A true partner in growth. The combination of human creativity and AI precision is a powerful competitive advantage that helped us scale globally.",
    avatar: 'https://i.pravatar.cc/150?u=elena'
  }
];

const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-gray-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-display font-bold mb-4">Client Success Stories</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Don't just take my word for it. Here is what industry leaders have to say about our collaborative growth journeys.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, idx) => (
            <div key={idx} className="p-8 bg-white/5 border border-white/10 rounded-3xl hover:bg-white/10 transition-all duration-300 relative group">
              <div className="absolute top-6 right-8 text-brand-500/20 group-hover:text-brand-500/40 transition-colors">
                <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017V14H17.017C14.8079 14 13.017 12.2091 13.017 10V5H21.017V10C21.017 11.1046 20.1216 12 19.017 12H17.017V14H19.017C20.1216 14 21.017 14.8954 21.017 16V21H14.017ZM3.017 21L3.017 18C3.017 16.8954 3.91243 16 5.017 16H8.017V14H6.017C3.80786 14 2.017 12.2091 2.017 10V5H10.017V10C10.017 11.1046 9.12157 12 8.017 12H6.017V14H8.017C9.12157 14 10.017 14.8954 10.017 16V21H3.017Z" />
                </svg>
              </div>
              
              <div className="flex items-center gap-4 mb-6">
                <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full object-cover ring-2 ring-brand-500/20" />
                <div>
                  <h4 className="font-bold text-white">{t.name}</h4>
                  <p className="text-brand-400 text-xs font-medium uppercase tracking-wider">{t.company}</p>
                </div>
              </div>

              <p className="text-gray-300 italic leading-relaxed relative z-10">
                "{t.quote}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
