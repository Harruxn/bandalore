import React from 'react';
import { Terminal, Menu, Mail, FileText, Code, Github, ExternalLink, Database, Cloud, Layers } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { GlassCard } from '../components/GlassCard';
import { PROJECTS, AVATAR_URL } from '../constants';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const featuredProjects = PROJECTS.slice(0, 2);

  return (
    <div className="min-h-screen pb-24 bg-tech-gradient">
      {/* Top Navigation Bar */}
      <nav className="sticky top-0 z-50 glass-header px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-primary p-1.5 rounded-lg flex items-center justify-center">
            <Terminal className="text-white" size={20} />
          </div>
          <span className="font-bold tracking-tight text-lg text-white">ALEX.DEV</span>
        </div>
        <div className="flex items-center gap-4">
          <button className="p-2 text-slate-400 hover:text-white transition-colors">
            <Menu size={24} />
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative px-6 pt-12 pb-8 flex flex-col items-center text-center">
        <div className="relative mb-6">
          <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full"></div>
          <div 
            className="relative bg-center bg-no-repeat aspect-square bg-cover rounded-full w-32 h-32 border-2 border-primary/50 shadow-2xl shadow-primary/20"
            style={{ backgroundImage: `url("${AVATAR_URL}")` }}
          ></div>
        </div>
        
        <h1 className="text-3xl font-bold tracking-tight mb-2 text-white">Alex Chen</h1>
        <p className="text-primary font-medium mb-1">CS Student & Aspiring Software Engineer</p>
        <p className="text-slate-400 max-w-xs mx-auto text-sm leading-relaxed mb-8">
          Building scalable infrastructure and intelligent algorithms for the future of software.
        </p>

        <div className="flex w-full max-w-sm gap-3">
          <button className="flex-1 bg-primary hover:bg-primary/90 text-white font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-2">
            <Mail size={20} />
            <span>Contact Me</span>
          </button>
          <button 
            onClick={() => navigate('/education')}
            className="flex-1 bg-white/10 hover:bg-white/20 text-white font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-2"
          >
            <FileText size={20} />
            <span>Resume</span>
          </button>
        </div>
      </header>

      {/* Section Divider */}
      <div className="px-6 flex items-center gap-4 py-4">
        <h2 className="text-sm font-bold uppercase tracking-widest text-primary shrink-0">Featured Projects</h2>
        <div className="h-[1px] w-full bg-white/10"></div>
      </div>

      {/* Featured Projects */}
      <main className="px-4 space-y-6">
        {featuredProjects.map((project) => (
          <GlassCard key={project.id} className="rounded-2xl overflow-hidden flex flex-col">
            <div 
              className="w-full bg-center bg-no-repeat aspect-video bg-cover"
              style={{ backgroundImage: `url("${project.image}")` }}
            ></div>
            <div className="p-5 flex flex-col gap-4">
              <div>
                <h3 className="text-lg font-bold mb-1 text-white">{project.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{project.description}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {project.tags.map(tag => (
                  <span key={tag} className="px-2.5 py-1 rounded bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-wider">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex items-center justify-between pt-2">
                <button className="text-sm font-bold flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors">
                  <Code size={18} />
                  GitHub
                </button>
                {project.hasDemo ? (
                  <button className="bg-primary/20 hover:bg-primary/30 text-primary px-4 py-2 rounded-lg text-xs font-bold transition-all">
                    Live Demo
                  </button>
                ) : (
                  <button className="bg-primary/20 hover:bg-primary/30 text-primary px-4 py-2 rounded-lg text-xs font-bold transition-all">
                    Docs
                  </button>
                )}
              </div>
            </div>
          </GlassCard>
        ))}

        {/* Tech Stack Header */}
        <div className="pt-8 pb-4">
          <h3 className="text-center text-sm font-bold uppercase tracking-[0.2em] text-slate-500 mb-6">Core Tech Stack</h3>
          <div className="grid grid-cols-4 gap-4">
            <TechItem icon={<Terminal size={24} className="text-primary" />} label="Node.js" />
            <TechItem icon={<Database size={24} className="text-primary" />} label="Postgres" />
            <TechItem icon={<Cloud size={24} className="text-primary" />} label="AWS" />
            <TechItem icon={<Layers size={24} className="text-primary" />} label="Docker" />
          </div>
        </div>
      </main>
    </div>
  );
};

const TechItem = ({ icon, label }: { icon: React.ReactNode; label: string }) => (
  <div className="flex flex-col items-center gap-2">
    <div className="w-12 h-12 rounded-xl glass-card flex items-center justify-center">
      {icon}
    </div>
    <span className="text-[10px] font-medium text-slate-400">{label}</span>
  </div>
);

export default Home;
