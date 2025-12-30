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
import { OnboardDashboard } from './components/OnboardDashboard';
import { NavSection, Department } from './types';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<NavSection>('dashboard');
  const [currentDepartment, setCurrentDepartment] = useState<Department>('agent');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  // New: View Mode State
  const [viewMode, setViewMode] = useState<'onshore' | 'onboard'>('onshore');

  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  const renderContent = () => {
    // If Onboard mode is active, override standard navigation
    if (viewMode === 'onboard') {
      return <OnboardDashboard />;
    }

    switch (activeSection) {
      case 'dashboard':
        return <Dashboard department={currentDepartment} />;
      case 'tasks':
        return <KanbanBoard department={currentDepartment} />;
      case 'calendar':
        return <CalendarView />;
      case 'contacts':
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
    <div className="flex h-screen overflow-hidden bg-background text-slate-100 font-sans selection:bg-brand selection:text-white relative">
      
      {/* Background */}
      <div className="fixed inset-0 z-0 bg-engineering-grid pointer-events-none opacity-20"></div>
      <div className="fixed top-0 left-0 w-full h-[500px] bg-brand/5 blur-[120px] pointer-events-none z-0"></div>

      {/* Conditional Sidebar - Only show in Onshore mode */}
      {viewMode === 'onshore' && (
        <Sidebar 
          activeSection={activeSection} 
          currentDepartment={currentDepartment}
          onNavigate={(section) => {
            setActiveSection(section);
            setIsSidebarOpen(false);
          }}
          onSwitchDepartment={(dept) => {
            setCurrentDepartment(dept);
            setActiveSection('dashboard');
            setIsSidebarOpen(false);
          }}
          isOpen={isSidebarOpen}
        />
      )}

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative z-10">
        <Header 
          onMenuClick={() => setIsSidebarOpen(true)}
          toggleTheme={() => {}} // No-op for now
          isDark={true}
          viewMode={viewMode}
          setViewMode={setViewMode}
        />

        <main className="flex-1 overflow-y-auto p-4 lg:p-8 relative scroll-smooth">
          <div className="max-w-[1600px] mx-auto h-full">
            {renderContent()}
          </div>
        </main>
        
        {isSidebarOpen && viewMode === 'onshore' && (
          <div 
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
            onClick={() => setIsSidebarOpen(false)}
          ></div>
        )}
      </div>
    </div>
  );
};

export default App;