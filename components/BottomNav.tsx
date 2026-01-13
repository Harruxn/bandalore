import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Home, LayoutGrid, User, Mail, FileText } from 'lucide-react';

export const BottomNav: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const NavItem = ({ path, icon: Icon, label }: { path: string; icon: any; label: string }) => (
    <button
      onClick={() => navigate(path)}
      className={`flex flex-col items-center gap-1 transition-colors ${
        isActive(path) ? 'text-primary' : 'text-slate-500 hover:text-slate-300'
      }`}
    >
      <Icon 
        size={24} 
        strokeWidth={isActive(path) ? 2.5 : 2}
        fill={isActive(path) && path === '/' ? "currentColor" : "none"}
      />
      <span className="text-[10px] font-bold">{label}</span>
    </button>
  );

  return (
    <div className="fixed bottom-0 left-0 right-0 glass-nav z-50 px-6 py-3 pb-8 border-t border-glass-border">
      <div className="flex justify-between items-center max-w-sm mx-auto">
        <NavItem path="/" icon={Home} label="Home" />
        <NavItem path="/projects" icon={LayoutGrid} label="Projects" />
        <NavItem path="/education" icon={User} label="Resume" />
        <NavItem path="/contact" icon={Mail} label="Contact" />
      </div>
    </div>
  );
};
