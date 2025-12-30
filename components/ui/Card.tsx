import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  noPadding?: boolean;
  highlight?: boolean;
}

export const Card: React.FC<CardProps> = ({ children, className = '', noPadding = false, highlight = false }) => {
  return (
    <div 
      className={`
        relative group
        bg-glass-light backdrop-blur-md
        border border-glass-border
        ${highlight ? 'shadow-[0_0_30px_-5px_rgba(0,229,153,0.1)] border-brand/30' : ''}
        transition-all duration-300
        ${noPadding ? '' : 'p-6'}
        ${className}
      `}
    >
      {/* Technical Corner Markers */}
      <div className={`absolute -top-px -left-px w-2 h-2 border-t border-l ${highlight ? 'border-brand' : 'border-zinc-500'} transition-colors duration-300`} />
      <div className={`absolute -top-px -right-px w-2 h-2 border-t border-r ${highlight ? 'border-brand' : 'border-zinc-500'} transition-colors duration-300`} />
      <div className={`absolute -bottom-px -left-px w-2 h-2 border-b border-l ${highlight ? 'border-brand' : 'border-zinc-500'} transition-colors duration-300`} />
      <div className={`absolute -bottom-px -right-px w-2 h-2 border-b border-r ${highlight ? 'border-brand' : 'border-zinc-500'} transition-colors duration-300`} />

      {children}
    </div>
  );
};