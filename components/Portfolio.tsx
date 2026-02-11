
import React, { useState, useEffect } from 'react';
import { Project } from '../types';

const PROJECTS_DATA: Project[] = [
  {
    id: '1',
    title: 'Global SaaS Expansion',
    category: 'SEO & Performance',
    description: 'Scaled organic traffic by 300% for a Series B SaaS startup through data-driven content strategy and technical SEO.',
    imageUrl: 'https://picsum.photos/seed/saas/800/600',
    metrics: [{ label: 'Traffic Growth', value: '+310%' }, { label: 'Conv. Rate', value: '4.2%' }]
  },
  {
    id: '2',
    title: 'E-commerce Revenue Blast',
    category: 'Paid Acquisition',
    description: 'Managed $2M+ in annual spend across Meta and Google Ads, achieving a record-breaking 6.5x ROAS.',
    imageUrl: 'https://picsum.photos/seed/ecommerce/800/600',
    metrics: [{ label: 'ROAS', value: '6.5x' }, { label: 'New Revenue', value: '$12M' }]
  },
  {
    id: '3',
    title: 'FinTech Content Engine',
    category: 'Content Marketing',
    description: 'Built a content production engine that generated 50k+ leads monthly via educational authority content.',
    imageUrl: 'https://picsum.photos/seed/fintech/800/600',
    metrics: [{ label: 'Monthly Leads', value: '50k+' }, { label: 'Brand Lift', value: '45%' }]
  }
];

const ProjectSkeleton: React.FC = () => (
  <div className="rounded-3xl bg-white/5 border border-white/10 flex flex-col h-full animate-pulse overflow-hidden">
    <div className="aspect-video bg-white/10 w-full"></div>
    <div className="p-8 space-y-4 flex-1 flex flex-col">
      <div className="h-8 bg-white/10 rounded-lg w-3/4"></div>
      <div className="space-y-2 flex-1">
        <div className="h-4 bg-white/5 rounded w-full"></div>
        <div className="h-4 bg-white/5 rounded w-5/6"></div>
        <div className="h-4 bg-white/5 rounded w-4/6"></div>
      </div>
      <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-6">
        <div className="space-y-2">
          <div className="h-8 bg-white/10 rounded w-1/2"></div>
          <div className="h-4 bg-white/5 rounded w-1/3"></div>
        </div>
        <div className="space-y-2">
          <div className="h-8 bg-white/10 rounded w-1/2"></div>
          <div className="h-4 bg-white/5 rounded w-1/3"></div>
        </div>
      </div>
    </div>
  </div>
);

const Portfolio: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate an API fetch
    const timer = setTimeout(() => {
      setProjects(PROJECTS_DATA);
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <section id="projects" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <h2 className="text-4xl font-display font-bold mb-4">Selected Case Studies</h2>
          <div className="w-20 h-1.5 bg-brand-500 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {loading ? (
            <>
              <ProjectSkeleton />
              <ProjectSkeleton />
              <ProjectSkeleton />
            </>
          ) : (
            projects.map((project) => (
              <div key={project.id} className="group overflow-hidden rounded-3xl bg-white/5 border border-white/10 hover:border-brand-500/30 transition-all flex flex-col shadow-lg hover:shadow-brand-500/5">
                <div className="relative overflow-hidden aspect-video">
                  <img 
                    src={project.imageUrl} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-all duration-1000 ease-out group-hover:scale-110 group-hover:rotate-1 group-hover:translate-x-1" 
                  />
                  {/* Overlay gradient for depth */}
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity"></div>
                  
                  <div className="absolute top-4 left-4 z-10">
                    <span className="px-3 py-1 bg-brand-600 text-xs font-bold rounded-full uppercase tracking-wider shadow-lg ring-1 ring-white/20">{project.category}</span>
                  </div>
                </div>
                <div className="p-8 flex-1 flex flex-col">
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-brand-400 transition-colors duration-300">{project.title}</h3>
                  <p className="text-gray-400 mb-6 flex-1 leading-relaxed line-clamp-3">{project.description}</p>
                  <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-6 mt-auto">
                    {project.metrics.map((m, i) => (
                      <div key={i}>
                        <div className="text-brand-400 text-2xl font-bold font-display group-hover:scale-110 transition-transform origin-left duration-500">{m.value}</div>
                        <div className="text-gray-500 text-sm font-medium">{m.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
