import React from 'react';
import { Bell, Search, Menu, Monitor, Ship } from 'lucide-react';
import { Button } from './ui/Button';

interface HeaderProps {
  onMenuClick: () => void;
  toggleTheme: () => void;
  isDark: boolean;
  viewMode: 'onshore' | 'onboard';
  setViewMode: (mode: 'onshore' | 'onboard') => void;
}

export const Header: React.FC<HeaderProps> = ({ onMenuClick, toggleTheme, isDark, viewMode, setViewMode }) => {
  return (
    <header className="h-20 bg-slate-900/80 backdrop-blur-xl border-b border-slate-800 flex items-center justify-between px-6 lg:px-10 sticky top-0 z-40">
      <div className="flex items-center gap-4">
        {viewMode === 'onshore' && (
          <button 
            onClick={onMenuClick}
            className="lg:hidden p-2 -ml-2 text-slate-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors"
          >
            <Menu className="h-6 w-6" />
          </button>
        )}
        
        {/* View Switcher */}
        <div className="bg-slate-800 p-1 rounded-lg border border-slate-700 flex items-center">
          <button
            onClick={() => setViewMode('onshore')}
            className={`
              flex items-center px-3 py-1.5 rounded-md text-xs font-bold uppercase tracking-wide transition-all
              ${viewMode === 'onshore' 
                ? 'bg-brand text-white shadow-sm' 
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-700'}
            `}
          >
            <Monitor className="w-3 h-3 mr-2" />
            Onshore
          </button>
          <button
            onClick={() => setViewMode('onboard')}
            className={`
              flex items-center px-3 py-1.5 rounded-md text-xs font-bold uppercase tracking-wide transition-all
              ${viewMode === 'onboard' 
                ? 'bg-blue-500 text-white shadow-sm' 
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-700'}
            `}
          >
            <Ship className="w-3 h-3 mr-2" />
            Onboard
          </button>
        </div>
      </div>

      <div className="flex items-center space-x-6">
        {viewMode === 'onshore' && (
          <div className="hidden md:flex items-center bg-slate-800 rounded-lg px-3 py-2 border border-slate-700 w-64 focus-within:ring-2 focus-within:ring-brand focus-within:border-transparent transition-all">
            <Search className="h-4 w-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Global Search..." 
              className="bg-transparent border-none focus:ring-0 text-sm ml-3 w-full text-white placeholder-slate-500"
            />
          </div>
        )}

        <div className="flex items-center gap-4">
          <button className="relative p-2 text-slate-400 hover:text-white transition-colors">
            <Bell className="h-5 w-5" />
            <span className="absolute top-2 right-2 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-slate-900"></span>
          </button>

          <div className="h-8 w-8 rounded-full bg-brand flex items-center justify-center text-white font-bold text-xs shadow-lg shadow-brand/20 cursor-pointer hover:opacity-90 transition-opacity">
            AM
          </div>
        </div>
      </div>
    </header>
  );
};