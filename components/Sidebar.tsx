import React, { useState } from 'react';
import { NavSection, Department } from '../types';
import { DEPARTMENTS } from '../constants';
import { 
  LayoutDashboard, 
  CheckSquare, 
  Calendar, 
  Terminal, // Changed from Bot
  Settings, 
  Users,
  FileText,
  ChevronDown,
  PieChart,
  Anchor,
  DollarSign,
  Ship,
  Briefcase,
  Activity,
  Wrench
} from 'lucide-react';

interface SidebarProps {
  activeSection: NavSection;
  currentDepartment: Department;
  onNavigate: (section: NavSection) => void;
  onSwitchDepartment: (dept: Department) => void;
  isOpen: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  activeSection, 
  currentDepartment, 
  onNavigate, 
  onSwitchDepartment, 
  isOpen 
}) => {
  const [isDeptMenuOpen, setIsDeptMenuOpen] = useState(false);
  const deptConfig = DEPARTMENTS[currentDepartment] || DEPARTMENTS.agent;

  const getDeptIcon = (deptId: string) => {
    switch (deptId) {
      case 'agent': return <Anchor className="w-4 h-4" />;
      case 'finance': return <DollarSign className="w-4 h-4" />;
      case 'crewing': return <Ship className="w-4 h-4" />;
      case 'hr': return <Briefcase className="w-4 h-4" />;
      case 'operations': return <Activity className="w-4 h-4" />;
      case 'charter': return <FileText className="w-4 h-4" />;
      case 'maintenance': return <Wrench className="w-4 h-4" />;
      default: return <Anchor className="w-4 h-4" />;
    }
  };

  const navItems = [
    { id: 'dashboard', label: 'Overview', icon: LayoutDashboard },
    { id: 'tasks', label: 'Workflows', icon: CheckSquare },
    { id: 'calendar', label: 'Schedule', icon: Calendar },
    { id: 'reports', label: 'Analytics', icon: PieChart },
  ];

  const secondaryItems = [
    { id: 'contacts', label: 'Directory', icon: Users },
    { id: 'ai-assistant', label: 'Command Ctr', icon: Terminal },
  ];

  return (
    <aside 
      className={`
        fixed inset-y-4 left-4 z-50 
        w-64 
        bg-[#09090b]/90 backdrop-blur-xl
        border border-white/10
        shadow-2xl shadow-black/50
        rounded-2xl
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-[120%]'}
        lg:translate-x-0 lg:static lg:h-[calc(100vh-2rem)] lg:my-4 lg:ml-4
        flex flex-col
      `}
    >
      {/* Department Selector */}
      <div className="p-4 border-b border-white/5">
        <button 
          onClick={() => setIsDeptMenuOpen(!isDeptMenuOpen)}
          className="w-full flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 transition-all group"
        >
          <div className="flex items-center gap-3">
            <div className="text-brand p-1 rounded border border-brand/20 bg-brand/5">
              {getDeptIcon(currentDepartment)}
            </div>
            <div className="text-left">
              <span className="block text-[10px] font-mono text-zinc-500 uppercase tracking-wider">Module</span>
              <span className="block text-sm font-medium text-white">{deptConfig.label}</span>
            </div>
          </div>
          <ChevronDown className={`w-4 h-4 text-zinc-500 transition-transform ${isDeptMenuOpen ? 'rotate-180' : ''}`} />
        </button>

        {isDeptMenuOpen && (
          <div className="absolute top-[80px] left-4 right-4 bg-[#18181b] border border-white/10 rounded-xl shadow-xl overflow-hidden py-1 z-50 animate-in fade-in zoom-in-95">
             <div className="px-3 py-2 text-[10px] font-mono text-zinc-500 uppercase">Select Module</div>
             {Object.values(DEPARTMENTS).map(dept => (
               <button
                 key={dept.id}
                 onClick={() => {
                   onSwitchDepartment(dept.id as Department);
                   setIsDeptMenuOpen(false);
                 }}
                 className={`
                   w-full flex items-center px-3 py-2 text-sm font-medium transition-colors font-mono
                   ${currentDepartment === dept.id 
                     ? 'text-brand bg-brand/5' 
                     : 'text-zinc-400 hover:text-white hover:bg-white/5'}
                 `}
               >
                 {dept.label}
               </button>
             ))}
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto py-6 px-4 space-y-8">
        <div>
          <div className="mb-3 px-2 text-[10px] font-mono text-zinc-500 uppercase tracking-widest flex items-center">
            <span className="w-1 h-1 bg-zinc-600 rounded-full mr-2"></span>
            Primary
          </div>
          <nav className="space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id as NavSection)}
                className={`
                  w-full flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-all group
                  ${activeSection === item.id 
                    ? 'bg-brand/10 text-brand border border-brand/20' 
                    : 'text-zinc-400 hover:text-white hover:bg-white/5 border border-transparent'}
                `}
              >
                <item.icon className={`mr-3 h-4 w-4 transition-colors ${activeSection === item.id ? 'text-brand' : 'text-zinc-500 group-hover:text-zinc-300'}`} />
                {item.label}
                {activeSection === item.id && (
                  <div className="ml-auto w-1.5 h-1.5 bg-brand rounded-full shadow-[0_0_8px_rgba(0,229,153,0.5)]"></div>
                )}
              </button>
            ))}
          </nav>
        </div>

        <div>
          <div className="mb-3 px-2 text-[10px] font-mono text-zinc-500 uppercase tracking-widest flex items-center">
            <span className="w-1 h-1 bg-zinc-600 rounded-full mr-2"></span>
            System
          </div>
          <nav className="space-y-1">
            {secondaryItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id as NavSection)}
                className={`
                   w-full flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-all group
                   ${activeSection === item.id 
                     ? 'bg-brand/10 text-brand border border-brand/20' 
                     : 'text-zinc-400 hover:text-white hover:bg-white/5 border border-transparent'}
                `}
              >
                <item.icon className={`mr-3 h-4 w-4 transition-colors ${activeSection === item.id ? 'text-brand' : 'text-zinc-500 group-hover:text-zinc-300'}`} />
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-white/5">
        <button 
          onClick={() => onNavigate('settings')}
          className="flex items-center w-full px-3 py-2.5 text-sm font-medium text-zinc-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
        >
          <Settings className="mr-3 h-4 w-4" />
          Config
        </button>
      </div>
    </aside>
  );
};