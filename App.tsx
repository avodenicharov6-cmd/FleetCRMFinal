import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { KanbanBoard } from './components/KanbanBoard';
import { CalendarView } from './components/CalendarView';
import { AIAssistant } from './components/AIAssistant';
import { EmployeesPage } from './components/EmployeesPage';
import { SettingsPage } from './components/SettingsPage';
import { ReportsPage } from './components/ReportsPage';
import { NavSection, Department } from './types';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<NavSection>('dashboard');
  const [currentDepartment, setCurrentDepartment] = useState<Department>('agent');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleTheme = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle('dark');
  };

  const renderContent = () => {
    switch (activeSection) {
      case 'dashboard':
        return <Dashboard department={currentDepartment} />;
      case 'tasks':
        return <KanbanBoard department={currentDepartment} />;
      case 'calendar':
        return <CalendarView />;
      case 'contacts':
        // For HR, it's Employees page. For others, likely similar but maybe different data.
        // We will default to EmployeesPage for HR/Crewing context.
        return <EmployeesPage />;
      case 'ai-assistant':
        return <AIAssistant />;
      case 'settings':
        return <SettingsPage />;
      case 'reports':
        return <ReportsPage />;
      default:
        return <Dashboard department={currentDepartment} />;
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-[#F2F4F7] dark:bg-[#000000] text-gray-900 dark:text-gray-100 font-sans selection:bg-gray-300 dark:selection:bg-gray-700 selection:text-black dark:selection:text-white transition-colors duration-300 relative">
      
      {/* Background Orbs/Gradients - Subtle for linear look */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden opacity-30 dark:opacity-20">
        <div className="absolute -top-[10%] -left-[10%] w-[60%] h-[60%] rounded-full bg-blue-100/20 dark:bg-zinc-800/20 blur-[100px]"></div>
      </div>

      <Sidebar 
        activeSection={activeSection} 
        currentDepartment={currentDepartment}
        onNavigate={(section) => {
          setActiveSection(section);
          setIsSidebarOpen(false);
        }}
        onSwitchDepartment={(dept) => {
          setCurrentDepartment(dept);
          setActiveSection('dashboard'); // Reset to dashboard on switch
          setIsSidebarOpen(false);
        }}
        isOpen={isSidebarOpen}
      />

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative z-10">
        <Header 
          onMenuClick={() => setIsSidebarOpen(!isSidebarOpen)} 
          toggleTheme={toggleTheme}
          isDark={isDark}
        />

        <main className="flex-1 overflow-y-auto p-4 lg:p-8 relative">
          <div className="max-w-7xl mx-auto h-full">
            {renderContent()}
          </div>
        </main>
        
        {/* Mobile Overlay */}
        {isSidebarOpen && (
          <div 
            className="fixed inset-0 bg-black/40 backdrop-blur-md z-40 lg:hidden"
            onClick={() => setIsSidebarOpen(false)}
          ></div>
        )}
      </div>
    </div>
  );
};

export default App;