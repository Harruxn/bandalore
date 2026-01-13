import React from 'react';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  glow?: boolean;
}

export const GlassCard: React.FC<GlassCardProps> = ({ children, className = '', glow = false }) => {
  return (
    <div 
      className={`glass-card ${glow ? 'hover:shadow-[0_0_20px_rgba(19,91,236,0.4)] hover:border-primary/50 transition-all duration-300' : ''} ${className}`}
    >
      {children}
    </div>
  );
};
