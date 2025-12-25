import React from 'react';
import { Bell, Search, Menu, Moon, Sun } from 'lucide-react';
import { Button } from './ui/Button';

interface HeaderProps {
  onMenuClick: () => void;
  toggleTheme: () => void;
  isDark: boolean;
}

export const Header: React.FC<HeaderProps> = ({ onMenuClick, toggleTheme, isDark }) => {
  return (
    <header className="h-20 bg-white/70 dark:bg-black/70 backdrop-blur-xl border-b border-gray-200 dark:border-white/5 flex items-center justify-between px-6 lg:px-10 sticky top-0 z-40">
      <div className="flex items-center w-full max-w-xl">
        <button 
          onClick={onMenuClick}
          className="lg:hidden p-2 -ml-2 text-gray-600 hover:text-black dark:text-gray-400 dark:hover:text-white rounded-lg hover:bg-white/20 transition-colors"
        >
          <Menu className="h-6 w-6" />
        </button>
        
        {/* Fixed Search Bar Styling */}
        <div className="hidden md:flex ml-4 items-center bg-gray-100 dark:bg-[#1C1C1E] rounded-xl px-4 py-2.5 border-transparent focus-within:ring-2 focus-within:ring-blue-500/50 transition-all w-full shadow-sm group">
          <Search className="h-4 w-4 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
          <input 
            type="text" 
            placeholder="Search fleet, crew, or tasks..." 
            className="bg-transparent border-none focus:ring-0 text-sm ml-3 w-full text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-500"
          />
        </div>
      </div>

      <div className="flex items-center space-x-4">
        <button 
          onClick={toggleTheme}
          className="p-2.5 text-gray-600 hover:text-black dark:text-gray-400 dark:hover:text-white rounded-xl hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"
        >
          {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </button>

        <button className="relative p-2.5 text-gray-600 hover:text-black dark:text-gray-400 dark:hover:text-white rounded-xl hover:bg-gray-100 dark:hover:bg-white/10 transition-colors">
          <Bell className="h-5 w-5" />
          <span className="absolute top-2.5 right-2.5 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-white dark:ring-black"></span>
        </button>

        <div className="flex items-center space-x-3 ml-2 pl-4 border-l border-gray-200 dark:border-white/10">
          <div className="h-9 w-9 rounded-full bg-gradient-to-tr from-blue-600 to-blue-500 flex items-center justify-center text-white font-bold text-xs shadow-md shadow-blue-500/20">
            AM
          </div>
        </div>
      </div>
    </header>
  );
};