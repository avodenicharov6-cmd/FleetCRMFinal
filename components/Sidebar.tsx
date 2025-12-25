import React, { useState } from 'react';
import { NavSection, Department } from '../types';
import { DEPARTMENTS } from '../constants';
import { 
  LayoutDashboard, 
  CheckSquare, 
  Calendar, 
  Bot, 
  Settings, 
  Users,
  FileText,
  ChevronDown,
  PieChart,
  Briefcase,
  Anchor,
  DollarSign,
  Ship,
  Wrench,
  Activity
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

  // Map departments to icons
  const getDeptIcon = (deptId: string) => {
    switch (deptId) {
      case 'agent': return <Anchor className="w-5 h-5" />;
      case 'finance': return <DollarSign className="w-5 h-5" />;
      case 'crewing': return <Ship className="w-5 h-5" />;
      case 'hr': return <Briefcase className="w-5 h-5" />;
      case 'operations': return <Activity className="w-5 h-5" />;
      case 'charter': return <FileText className="w-5 h-5" />;
      case 'maintenance': return <Wrench className="w-5 h-5" />;
      default: return <Anchor className="w-5 h-5" />;
    }
  };

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'tasks', label: 'Tasks', icon: CheckSquare },
    { id: 'calendar', label: 'Calendar', icon: Calendar },
    { id: 'reports', label: 'Reports', icon: PieChart },
  ];

  const secondaryItems = [
    { 
      id: 'contacts', 
      label: 'Employees', 
      icon: Users 
    },
    { id: 'ai-assistant', label: 'AI Assistant', icon: Bot },
  ];

  const availableDepartments = Object.values(DEPARTMENTS);

  return (
    <aside 
      className={`
        fixed inset-y-0 left-0 z-50 
        w-64 
        bg-white dark:bg-[#000000]
        border-r border-gray-200 dark:border-white/10
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0 lg:static
        flex flex-col
      `}
    >
      {/* Department Switcher Header */}
      <div className="h-20 flex items-center px-4 border-b border-gray-100 dark:border-white/5 relative z-20">
        <button 
          onClick={() => setIsDeptMenuOpen(!isDeptMenuOpen)}
          className="w-full flex items-center justify-between p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-white/5 transition-all group"
        >
          <div className="flex items-center gap-3">
            <div className={`
              p-2 rounded-lg flex items-center justify-center transition-colors
              ${currentDepartment === 'finance' ? 'bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400' : 
                currentDepartment === 'crewing' ? 'bg-green-50 text-green-600 dark:bg-green-900/20 dark:text-green-400' : 
                currentDepartment === 'hr' ? 'bg-purple-50 text-purple-600 dark:bg-purple-900/20 dark:text-purple-400' : 
                'bg-gray-100 text-gray-600 dark:bg-white/10 dark:text-white'}
            `}>
              {getDeptIcon(currentDepartment)}
            </div>
            <div className="text-left">
              <span className="block text-xs text-gray-500 font-medium uppercase tracking-wider mb-0.5">Department</span>
              <span className="block text-sm font-bold text-gray-900 dark:text-white truncate">{deptConfig.label}</span>
            </div>
          </div>
          <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${isDeptMenuOpen ? 'rotate-180' : ''}`} />
        </button>

        {/* Dropdown Menu */}
        {isDeptMenuOpen && (
          <div className="absolute top-[85px] left-3 right-3 bg-white dark:bg-[#1C1C1E] border border-gray-200 dark:border-white/10 rounded-lg shadow-xl overflow-hidden py-1 z-50 animate-in fade-in zoom-in-95 duration-200 origin-top">
             <div className="px-3 py-2 text-xs font-bold text-gray-400 uppercase tracking-widest">Switch To</div>
             {availableDepartments.map(dept => (
               <button
                 key={dept.id}
                 onClick={() => {
                   onSwitchDepartment(dept.id as Department);
                   setIsDeptMenuOpen(false);
                 }}
                 className={`
                   w-full flex items-center px-3 py-2 text-sm font-medium transition-colors
                   ${currentDepartment === dept.id 
                     ? 'bg-gray-50 dark:bg-white/10 text-gray-900 dark:text-white' 
                     : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-gray-200'}
                 `}
               >
                 <span className="mr-3 opacity-70">{getDeptIcon(dept.id)}</span>
                 {dept.label}
                 {currentDepartment === dept.id && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-white"></div>}
               </button>
             ))}
          </div>
        )}
      </div>

      <div className="flex-1 overflow-y-auto py-6 px-3 space-y-6">
        <div>
          <div className="mb-2 px-3 text-[10px] font-bold text-gray-400 dark:text-gray-600 uppercase tracking-widest">
            Workspace
          </div>
          <nav className="space-y-0.5">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id as NavSection)}
                className={`
                  w-full flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-colors
                  ${activeSection === item.id 
                    ? 'bg-gray-100 text-gray-900 dark:bg-white/10 dark:text-white' 
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-gray-200'}
                `}
              >
                <item.icon className={`mr-3 h-4 w-4 ${activeSection === item.id ? 'text-gray-900 dark:text-white' : 'text-gray-400 dark:text-gray-500'}`} />
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        <div>
          <div className="mb-2 px-3 text-[10px] font-bold text-gray-400 dark:text-gray-600 uppercase tracking-widest">
            Management
          </div>
          <nav className="space-y-0.5">
            {secondaryItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id as NavSection)}
                className={`
                   w-full flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-colors
                   ${activeSection === item.id 
                     ? 'bg-gray-100 text-gray-900 dark:bg-white/10 dark:text-white' 
                     : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-gray-200'}
                `}
              >
                <item.icon className={`mr-3 h-4 w-4 ${activeSection === item.id ? 'text-gray-900 dark:text-white' : 'text-gray-400 dark:text-gray-500'}`} />
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      <div className="p-3 border-t border-gray-100 dark:border-white/5">
        <button 
          onClick={() => onNavigate('settings')}
          className={`
            flex items-center w-full px-3 py-2.5 text-sm font-medium rounded-lg transition-colors
            ${activeSection === 'settings'
              ? 'bg-gray-100 text-gray-900 dark:bg-white/10 dark:text-white'
              : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-gray-200'}
          `}
        >
          <Settings className="mr-3 h-4 w-4" />
          Settings
        </button>
      </div>
    </aside>
  );
};