import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  noPadding?: boolean;
}

export const Card: React.FC<CardProps> = ({ children, className = '', noPadding = false }) => {
  return (
    <div 
      className={`
        relative overflow-hidden
        bg-white/80 dark:bg-zinc-900/80
        backdrop-blur-xl saturate-150
        border border-gray-200 dark:border-white/5
        shadow-[0_2px_12px_-2px_rgba(0,0,0,0.05)] dark:shadow-[0_4px_24px_-1px_rgba(0,0,0,0.3)]
        rounded-xl
        ${noPadding ? '' : 'p-6'}
        ${className}
      `}
    >
      {/* Optional subtle noise texture or shine could go here */}
      {children}
    </div>
  );
};