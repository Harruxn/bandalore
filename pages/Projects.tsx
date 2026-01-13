import React, { useState } from 'react';
import { Search, Bell, Code, ExternalLink, Terminal, Rocket, Ban } from 'lucide-react';
import { GlassCard } from '../components/GlassCard';
import { PROJECTS, AVATAR_URL } from '../constants';

const FILTERS = ['All', 'Python', 'React', 'AWS', 'Golang'];

const Projects: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProjects = PROJECTS.filter(project => {
    const matchesFilter = activeFilter === 'All' || project.category === activeFilter;
    const matchesSearch = project.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          project.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="min-h-screen pb-24 bg-background-dark">
      {/* Top Nav */}
      <nav className="sticky top-0 z-50 bg-background-dark/80 backdrop-blur-md px-4 py-4 flex items-center justify-between border-b border-glass-border">
        <div className="flex size-10 shrink-0 items-center">
          <div 
            className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 border-2 border-primary"
            style={{ backgroundImage: `url("${AVATAR_URL}")` }}
          ></div>
        </div>
        <h1 className="text-xl font-bold tracking-tight text-center flex-1 text-white">Projects</h1>
        <div className="flex w-10 items-center justify-end">
          <button className="p-2 rounded-full hover:bg-slate-800 text-slate-400">
            <Bell size={24} />
          </button>
        </div>
      </nav>

      {/* Search */}
      <div className="px-4 pt-6">
        <label className="flex flex-col w-full group">
          <div className="flex w-full items-stretch rounded-xl shadow-sm h-14">
            <div className="text-slate-400 flex border-none bg-[#232f48] items-center justify-center pl-4 rounded-l-xl">
              <Search size={20} />
            </div>
            <input 
              className="flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-r-xl text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border-none bg-[#232f48] h-full placeholder:text-[#92a4c9] px-4 pl-2 text-base font-normal leading-normal"
              placeholder="Search projects or stack..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </label>
      </div>

      {/* Filters */}
      <div className="flex gap-3 px-4 py-6 overflow-x-auto no-scrollbar">
        {FILTERS.map(filter => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`flex h-10 shrink-0 items-center justify-center px-6 rounded-xl transition-colors ${
              activeFilter === filter 
                ? 'bg-primary shadow-lg shadow-primary/20 text-white font-semibold' 
                : 'bg-[#232f48] border border-slate-700 text-white font-medium hover:border-primary'
            }`}
          >
            <p className="text-sm">{filter}</p>
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 gap-6 p-4">
        {filteredProjects.map(project => (
          <GlassCard key={project.id} glow={true} className="rounded-2xl flex flex-col gap-0 overflow-hidden">
            <div 
              className="w-full bg-center bg-no-repeat aspect-video bg-cover relative group"
              style={{ backgroundImage: `url("${project.image}")` }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              {project.featured && (
                <div className="absolute top-3 right-3 bg-primary/90 text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider backdrop-blur-sm">
                  Featured
                </div>
              )}
            </div>
            
            <div className="p-5">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-white text-xl font-bold leading-tight">{project.title}</h3>
                <div className="flex gap-3">
                  {project.hasSource && (
                    <button className="text-slate-400 hover:text-primary transition-colors">
                      <Code size={20} />
                    </button>
                  )}
                  {project.hasDemo && (
                    <button className="text-slate-400 hover:text-primary transition-colors">
                      <ExternalLink size={20} />
                    </button>
                  )}
                </div>
              </div>
              
              <p className="text-[#92a4c9] text-sm font-normal leading-relaxed mb-4">{project.description}</p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map(tag => (
                  <span 
                    key={tag}
                    className={`px-2 py-1 rounded text-[11px] font-bold uppercase tracking-tight border ${
                      tag === project.category 
                        ? 'bg-primary/10 border-primary/20 text-primary' 
                        : 'bg-slate-700/50 border-slate-600 text-slate-300'
                    }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex gap-4 border-t border-white/5 pt-4">
                <div className="flex flex-col flex-1 items-center gap-1 group cursor-pointer">
                  <div className="rounded-full bg-slate-800 p-2 group-hover:bg-primary transition-colors">
                    <Terminal size={20} className="text-white" />
                  </div>
                  <p className="text-slate-400 group-hover:text-white text-[10px] font-semibold uppercase">Source</p>
                </div>
                
                {project.hasDemo ? (
                  <div className="flex flex-col flex-1 items-center gap-1 group cursor-pointer">
                    <div className="rounded-full bg-slate-800 p-2 group-hover:bg-primary transition-colors">
                      <Rocket size={20} className="text-white" />
                    </div>
                    <p className="text-slate-400 group-hover:text-white text-[10px] font-semibold uppercase">Live Demo</p>
                  </div>
                ) : (
                  <div className="flex flex-col flex-1 items-center gap-1 opacity-40 cursor-not-allowed">
                    <div className="rounded-full bg-slate-800 p-2">
                      <Ban size={20} className="text-white" />
                    </div>
                    <p className="text-slate-400 text-[10px] font-semibold uppercase">No Demo</p>
                  </div>
                )}
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
};

export default Projects;
