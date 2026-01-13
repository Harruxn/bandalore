import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, GraduationCap, Terminal, ScrollText, BarChart3, Globe, BadgeCheck } from 'lucide-react';
import { GlassCard } from '../components/GlassCard';
import { EXPERIENCE_DATA } from '../constants';

const Education: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="relative flex h-auto min-h-screen w-full mx-auto flex-col overflow-x-hidden pb-10 bg-background-dark">
      {/* Header */}
      <header className="sticky top-0 z-50 flex items-center bg-background-dark/80 backdrop-blur-md p-4 pb-2 justify-between">
        <button 
          onClick={() => navigate('/')}
          className="text-primary flex size-12 shrink-0 items-center justify-start cursor-pointer hover:opacity-80"
        >
          <ChevronLeft size={24} />
        </button>
        <h2 className="text-white text-lg font-bold leading-tight tracking-tight flex-1 text-center pr-12">
          Education & Achievements
        </h2>
      </header>

      {/* Timeline Section */}
      <div className="px-4 pt-6">
        <div className="grid grid-cols-[40px_1fr] gap-x-4">
          {EXPERIENCE_DATA.map((item, index) => {
            const isLast = index === EXPERIENCE_DATA.length - 1;
            const Icon = item.type === 'Education' ? (item.isCurrent ? GraduationCap : ScrollText) : Terminal;
            
            return (
              <React.Fragment key={item.id}>
                <div className="flex flex-col items-center gap-1">
                  <div className={`flex items-center justify-center rounded-full size-8 ${
                    item.isCurrent 
                      ? 'bg-primary shadow-[0_0_15px_rgba(19,91,236,0.4)]' 
                      : 'bg-white/5 border border-white/20'
                  }`}>
                    <Icon size={14} className={item.isCurrent ? 'text-white' : 'text-white'} />
                  </div>
                  {!isLast && <div className="w-[2px] bg-primary/30 h-full min-h-[60px]"></div>}
                </div>
                
                <div className={`flex flex-1 flex-col ${!isLast ? 'pb-8' : ''}`}>
                  <GlassCard className="p-4 rounded-xl">
                    {item.isCurrent && (
                      <p className="text-primary text-xs font-bold uppercase tracking-widest mb-1">Current</p>
                    )}
                    <p className="text-white text-base font-bold leading-normal">{item.company}</p>
                    <p className="text-[#92a4c9] text-sm font-medium">{item.role} • {item.period}</p>
                    <p className="text-[#92a4c9]/70 text-xs mt-2 leading-relaxed">{item.description}</p>
                    {item.tags && (
                      <div className="flex flex-wrap gap-2 mt-3">
                        {item.tags.map(tag => (
                          <span key={tag} className="px-2 py-1 bg-primary/10 text-primary text-[10px] font-bold rounded border border-primary/20">
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </GlassCard>
                </div>
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Section Header */}
      <div className="pt-10 px-4">
        <h3 className="text-white text-xl font-bold leading-tight tracking-tight">Standardized Tests</h3>
        <div className="h-[2px] w-12 bg-primary mt-2 rounded-full"></div>
      </div>

      {/* Stats Section */}
      <div className="flex flex-col gap-4 p-4 mt-2">
        {/* SAT Card */}
        <GlassCard className="flex flex-col gap-4 p-6 rounded-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <BarChart3 size={60} />
          </div>
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[#92a4c9] text-sm font-medium mb-1">SAT Score</p>
              <p className="text-white tracking-tight text-4xl font-bold leading-tight">
                1540<span className="text-lg text-gray-400 font-normal">/1600</span>
              </p>
            </div>
            <div className="bg-emerald-500/10 text-emerald-500 px-3 py-1 rounded-full text-xs font-bold border border-emerald-500/20">
              Top 1%
            </div>
          </div>
          <div className="space-y-3 mt-4">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-[#92a4c9]">Mathematics</span>
                <span className="text-white font-bold">790/800</span>
              </div>
              <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                <div className="bg-primary h-full rounded-full" style={{ width: '98.7%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-[#92a4c9]">Reading & Writing</span>
                <span className="text-white font-bold">750/800</span>
              </div>
              <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                <div className="bg-primary/60 h-full rounded-full" style={{ width: '93.7%' }}></div>
              </div>
            </div>
          </div>
        </GlassCard>

        {/* IELTS Card */}
        <GlassCard className="flex flex-col gap-4 p-6 rounded-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Globe size={60} />
          </div>
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[#92a4c9] text-sm font-medium mb-1">IELTS Band</p>
              <p className="text-white tracking-tight text-4xl font-bold leading-tight">
                8.5<span className="text-lg text-gray-400 font-normal">/9.0</span>
              </p>
            </div>
            <div className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-bold border border-primary/20 uppercase">
              CEFR C2
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-4">
            <div className="p-3 bg-white/5 rounded-lg border border-white/5">
              <p className="text-[10px] text-[#92a4c9] uppercase font-bold tracking-tighter">Listening</p>
              <p className="text-white text-lg font-bold">9.0</p>
            </div>
            <div className="p-3 bg-white/5 rounded-lg border border-white/5">
              <p className="text-[10px] text-[#92a4c9] uppercase font-bold tracking-tighter">Reading</p>
              <p className="text-white text-lg font-bold">9.0</p>
            </div>
            <div className="p-3 bg-white/5 rounded-lg border border-white/5">
              <p className="text-[10px] text-[#92a4c9] uppercase font-bold tracking-tighter">Writing</p>
              <p className="text-white text-lg font-bold">7.5</p>
            </div>
            <div className="p-3 bg-white/5 rounded-lg border border-white/5">
              <p className="text-[10px] text-[#92a4c9] uppercase font-bold tracking-tighter">Speaking</p>
              <p className="text-white text-lg font-bold">8.5</p>
            </div>
          </div>
        </GlassCard>

        {/* Additional Certs */}
        <div className="mt-6">
          <h4 className="text-white text-sm font-bold mb-4 uppercase tracking-widest opacity-60">Additional Certifications</h4>
          <GlassCard className="rounded-xl p-2 divide-y divide-white/5">
            <div className="flex justify-between items-center px-3 py-3">
              <div className="flex items-center gap-3">
                <BadgeCheck className="text-primary" size={20} />
                <p className="text-white text-sm font-medium">Google Cloud Professional</p>
              </div>
              <p className="text-[#92a4c9] text-xs">2023</p>
            </div>
            <div className="flex justify-between items-center px-3 py-3">
              <div className="flex items-center gap-3">
                <BadgeCheck className="text-primary" size={20} />
                <p className="text-white text-sm font-medium">AWS Solutions Architect</p>
              </div>
              <p className="text-[#92a4c9] text-xs">2022</p>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
};

export default Education;
