
import React, { useState } from 'react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Modal } from './ui/Modal';
import { MOCK_ALARMS, MOCK_LOGS, MOCK_PERMITS, MOCK_INCIDENTS } from '../constants';
import { LogEntry, Incident } from '../types';
import { 
  AlertTriangle, 
  CheckSquare, 
  Users, 
  FileText, 
  Shield, 
  Save, 
  BookOpen, 
  Wrench,
  Anchor,
  Wifi,
  Flame,
  Sparkles,
  ChevronLeft,
  CheckCircle2,
  Bell
} from 'lucide-react';

// --- Maintenance View Component ---
interface MaintenanceItem {
  id: string;
  asset: string;
  task: string;
  type: 'CHECK' | 'READING' | 'INSPECTION';
  unit?: string;
  status: 'PENDING' | 'COMPLETED' | 'FLAGGED';
  value?: string;
}

const MaintenanceView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [items, setItems] = useState<MaintenanceItem[]>([
    { id: 'm1', asset: 'Main Engine 1', task: 'Check Oil Level', type: 'READING', unit: 'mm', status: 'PENDING' },
    { id: 'm2', asset: 'Main Engine 1', task: 'Visual Inspection (Leaks)', type: 'INSPECTION', status: 'PENDING' },
    { id: 'm3', asset: 'Generator 1', task: 'Record Running Hours', type: 'READING', unit: 'hrs', status: 'PENDING' },
    { id: 'm4', asset: 'Bilge Pump Fwd', task: 'Test Operation', type: 'CHECK', status: 'PENDING' },
    { id: 'm5', asset: 'Steering Gear', task: 'Check Hydraulic Pressure', type: 'READING', unit: 'bar', status: 'PENDING' },
  ]);

  const handleComplete = (id: string, value?: string) => {
    setItems(items.map(i => i.id === id ? { ...i, status: 'COMPLETED', value } : i));
  };

  const handleFlag = (id: string) => {
    setItems(items.map(i => i.id === id ? { ...i, status: 'FLAGGED' } : i));
  };

  const pendingCount = items.filter(i => i.status === 'PENDING').length;
  const progress = ((items.length - pendingCount) / items.length) * 100;

  return (
    <div className="space-y-6 animate-in slide-in-from-right duration-300">
      {/* Header */}
      <div className="flex items-center gap-4 bg-slate-900 border-b border-slate-800 pb-6">
        <button onClick={onBack} className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <div>
          <h1 className="text-xl font-bold text-white flex items-center gap-2">
            <Wrench className="w-5 h-5 text-slate-400" /> Routine Maintenance Round
          </h1>
          <p className="text-sm text-slate-400">Daily Engine Room Checks • {new Date().toLocaleDateString()}</p>
        </div>
        <div className="ml-auto flex items-center gap-3">
           <div className="text-right">
             <div className="text-xs text-slate-500 uppercase font-bold">Progress</div>
             <div className="text-white font-mono font-bold">{Math.round(progress)}%</div>
           </div>
           <div className="w-32 h-2 bg-slate-800 rounded-full overflow-hidden">
             <div className="h-full bg-blue-600 transition-all duration-500" style={{ width: `${progress}%` }}></div>
           </div>
        </div>
      </div>

      {/* Checklist Grid */}
      <div className="grid grid-cols-1 gap-3">
        {items.map(item => (
          <div key={item.id} className={`p-4 rounded-lg border transition-all ${item.status === 'COMPLETED' ? 'bg-slate-900/50 border-slate-800 opacity-70' : 'bg-slate-800/80 border-slate-700'}`}>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    {item.asset}
                  </span>
                  {item.status === 'FLAGGED' && <span className="text-xs font-bold text-red-400 flex items-center gap-1"><AlertTriangle className="w-3 h-3"/> Flagged</span>}
                  {item.status === 'COMPLETED' && <span className="text-xs font-bold text-green-400 flex items-center gap-1"><CheckCircle2 className="w-3 h-3"/> Done</span>}
                </div>
                <h3 className="text-base font-medium text-slate-200">{item.task}</h3>
              </div>

              {/* Action Area */}
              <div className="flex items-center gap-3">
                 {item.status === 'PENDING' && (
                   <>
                     {item.type === 'READING' && (
                       <div className="relative">
                         <input 
                           type="number" 
                           placeholder={`0 ${item.unit}`} 
                           className="w-32 bg-slate-900 border border-slate-600 rounded px-3 py-2 text-white focus:border-blue-500 outline-none text-right font-mono text-sm"
                           onKeyDown={(e) => {
                             if(e.key === 'Enter') handleComplete(item.id, (e.target as HTMLInputElement).value);
                           }}
                         />
                         <span className="absolute right-3 top-2.5 text-xs text-slate-500">{item.unit}</span>
                       </div>
                     )}
                     
                     <button 
                        onClick={() => handleFlag(item.id)}
                        className="p-2 text-slate-400 hover:text-red-400 hover:bg-slate-700 rounded transition-colors"
                        title="Flag Defect"
                     >
                       <AlertTriangle className="w-5 h-5" />
                     </button>

                     <button 
                       onClick={() => handleComplete(item.id, 'Checked')}
                       className="flex items-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 border border-slate-600 text-white rounded font-medium transition-colors text-sm"
                     >
                       {item.type === 'READING' ? 'Save' : 'Confirm'}
                     </button>
                   </>
                 )}
                 {item.status !== 'PENDING' && (
                   <button 
                     onClick={() => setItems(items.map(i => i.id === item.id ? { ...i, status: 'PENDING', value: undefined } : i))}
                     className="text-xs text-slate-500 hover:text-white underline"
                   >
                     Undo
                   </button>
                 )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-end pt-6">
        <Button size="lg" disabled={progress < 100} className="bg-blue-600 hover:bg-blue-500">
          <Save className="w-4 h-4 mr-2" />
          Submit Maintenance Report
        </Button>
      </div>
    </div>
  );
};

// --- Main Dashboard Component ---

export const OnboardDashboard: React.FC = () => {
  const [currentView, setCurrentView] = useState<'DASHBOARD' | 'MAINTENANCE'>('DASHBOARD');
  const [logs, setLogs] = useState<LogEntry[]>(MOCK_LOGS);
  const [incidents, setIncidents] = useState<Incident[]>(MOCK_INCIDENTS);
  
  // Modal States
  const [isLogModalOpen, setIsLogModalOpen] = useState(false);
  const [isIncidentModalOpen, setIsIncidentModalOpen] = useState(false);
  const [isQuickAskOpen, setIsQuickAskOpen] = useState(false);

  // Form States
  const [newLogEntry, setNewLogEntry] = useState('');
  const [newLogHandover, setNewLogHandover] = useState('');
  const [newIncidentDesc, setNewIncidentDesc] = useState('');
  const [newIncidentLoc, setNewIncidentLoc] = useState('');
  const [newIncidentType, setNewIncidentType] = useState<'INCIDENT' | 'NEAR_MISS' | 'OBSERVATION'>('OBSERVATION');

  const handleAddLog = (e: React.FormEvent) => {
    e.preventDefault();
    const entry: LogEntry = {
      id: Date.now().toString(),
      timestamp: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}),
      position: '42°32\'N 006°12\'E', // Mock GPS
      entry: newLogEntry,
      author: 'Captain (You)',
      type: newLogHandover ? 'HANDOVER' : 'ROUTINE',
      status: 'PENDING'
    };
    setLogs([entry, ...logs]);
    setIsLogModalOpen(false);
    setNewLogEntry('');
    setNewLogHandover('');
  };

  const handleAddIncident = (e: React.FormEvent) => {
    e.preventDefault();
    const incident: Incident = {
      id: Date.now().toString(),
      type: newIncidentType,
      description: newIncidentDesc,
      location: newIncidentLoc,
      time: 'Just now',
      status: 'OPEN'
    };
    setIncidents([incident, ...incidents]);
    setIsIncidentModalOpen(false);
    setNewIncidentDesc('');
    setNewIncidentLoc('');
  };

  if (currentView === 'MAINTENANCE') {
    return <MaintenanceView onBack={() => setCurrentView('DASHBOARD')} />;
  }

  return (
    <div className="space-y-6 pb-20 animate-fade-in text-slate-200">
      
      {/* 1. Vessel Status Strip - Clean, Professional */}
      <div className="bg-slate-900 border-b border-slate-800 pb-6 flex flex-col md:flex-row justify-between items-center">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-slate-800 border border-slate-700 rounded-lg text-slate-300">
            <Anchor className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white tracking-tight">M/Y Eclipse</h1>
            <p className="text-sm text-slate-400 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
              At Sea • En route to Nice (ETA 14:00)
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-8 mt-4 md:mt-0 bg-slate-800/50 px-6 py-3 rounded-lg border border-slate-700/50">
          <div className="flex flex-col items-end">
            <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Readiness</span>
            <span className="text-green-400 font-bold flex items-center gap-1.5 text-sm">
              <Shield className="w-3.5 h-3.5" /> Ready to Sail
            </span>
          </div>
          <div className="h-8 w-px bg-slate-700"></div>
          <div className="flex flex-col items-end">
             <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Sync Status</span>
             <span className="text-slate-300 font-bold flex items-center gap-1.5 text-sm">
               <Wifi className="w-3.5 h-3.5" /> Online
             </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* 2. Critical Alerts & Safety Panel (Left Col) */}
        <div className="space-y-6">
          {/* Critical Alarms - Standard Card, Red Accent */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-sm">
             <div className="bg-slate-800/50 px-4 py-3 border-b border-slate-800 flex justify-between items-center">
               <h3 className="text-white font-bold flex items-center gap-2 text-sm uppercase tracking-wide">
                 <Bell className="w-4 h-4 text-red-500" /> Alarms ({MOCK_ALARMS.length})
               </h3>
             </div>
             <div className="divide-y divide-slate-800">
               {MOCK_ALARMS.map(alarm => (
                 <div key={alarm.id} className="p-4 border-l-2 border-red-500 bg-slate-900 hover:bg-slate-800/50 transition-colors">
                   <div className="flex justify-between items-start mb-1">
                     <span className="font-bold text-slate-200">{alarm.system}</span>
                     <span className="text-xs font-mono text-slate-500">{alarm.time}</span>
                   </div>
                   <p className="text-sm text-red-400">{alarm.message}</p>
                 </div>
               ))}
             </div>
          </div>

          {/* Active Permits - Standard Card, Amber Accent */}
          <Card className="bg-slate-900 border-slate-800" noPadding>
             <div className="bg-slate-800/50 px-4 py-3 border-b border-slate-800 flex justify-between items-center">
               <h3 className="text-white font-bold flex items-center gap-2 text-sm uppercase tracking-wide">
                 <Flame className="w-4 h-4 text-amber-500" /> Active Permits
               </h3>
             </div>
             <div className="p-4 space-y-3">
               {MOCK_PERMITS.map(permit => (
                 <div key={permit.id} className="flex justify-between items-center p-3 rounded bg-slate-800 border-l-2 border-amber-500">
                   <div>
                     <div className="text-sm font-bold text-slate-200">{permit.type}</div>
                     <div className="text-xs text-slate-500 mt-0.5">{permit.location} • {permit.holder}</div>
                   </div>
                   <div className="text-right">
                      <div className="text-[10px] text-slate-500 uppercase">Expires</div>
                      <div className="text-sm font-mono text-amber-500">{permit.expiresAt}</div>
                   </div>
                 </div>
               ))}
             </div>
          </Card>
        </div>

        {/* 3. Operational Tasks & Actions (Center Col) */}
        <div className="space-y-6">
           {/* Quick Task Overview */}
           <Card className="bg-slate-900 border-slate-800" noPadding>
             <div className="px-4 py-3 border-b border-slate-800 flex justify-between items-center bg-slate-800/50">
               <h3 className="font-bold text-white flex items-center gap-2 text-sm uppercase tracking-wide">
                 <CheckSquare className="w-4 h-4 text-blue-500" /> Tasks Overview
               </h3>
               <div className="flex gap-2">
                  <span className="text-[10px] bg-slate-800 border border-slate-700 px-2 py-0.5 rounded text-slate-400">Safety (2)</span>
                  <span className="text-[10px] bg-slate-800 border border-slate-700 px-2 py-0.5 rounded text-slate-400">Maint (5)</span>
               </div>
             </div>
             <div className="divide-y divide-slate-800">
               {[
                 { title: 'Weekly Fire Pump Test', due: 'Today', type: 'Safety', urgent: true },
                 { title: 'Guest Cabin 2 A/C Filter', due: 'Tomorrow', type: 'Maint', urgent: false },
                 { title: 'Provisioning Check', due: '14:00', type: 'Ops', urgent: false },
               ].map((task, i) => (
                 <div key={i} className="flex items-center gap-3 p-4 hover:bg-slate-800/30 transition-colors cursor-pointer group">
                   <div className={`w-3 h-3 rounded-sm border ${task.urgent ? 'border-red-500 bg-red-500/10' : 'border-slate-600'}`}></div>
                   <div className="flex-1">
                     <div className="text-sm font-medium text-slate-300 group-hover:text-white transition-colors">{task.title}</div>
                     <div className="text-xs text-slate-500 mt-0.5">{task.type} • Due {task.due}</div>
                   </div>
                   {task.urgent && <span className="text-[10px] font-bold text-red-400 bg-red-950/30 px-1.5 py-0.5 rounded border border-red-900/50">URGENT</span>}
                 </div>
               ))}
             </div>
             <div className="p-3 border-t border-slate-800 bg-slate-800/20">
               <button className="w-full text-center text-xs text-slate-400 hover:text-white font-medium uppercase tracking-wide">View All Tasks</button>
             </div>
           </Card>

           {/* Incidents & HSE */}
           <Card className="bg-slate-900 border-slate-800">
             <div className="flex justify-between items-center mb-4">
               <h3 className="font-bold text-white flex items-center gap-2 text-sm uppercase tracking-wide">
                 <Shield className="w-4 h-4 text-green-500" /> HSE Summary
               </h3>
               <button onClick={() => setIsIncidentModalOpen(true)} className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 px-3 py-1.5 rounded border border-slate-700 transition-colors">
                 + Report
               </button>
             </div>
             <div className="space-y-3">
               <div className="flex gap-3 mb-2">
                 <div className="flex-1 bg-slate-800/50 rounded p-3 border border-slate-800">
                   <div className="text-xl font-bold text-white">{incidents.length}</div>
                   <div className="text-[10px] text-slate-500 uppercase tracking-wide">Open Cases</div>
                 </div>
                 <div className="flex-1 bg-slate-800/50 rounded p-3 border border-slate-800">
                   <div className="text-xl font-bold text-green-500">142</div>
                   <div className="text-[10px] text-slate-500 uppercase tracking-wide">Safe Days</div>
                 </div>
               </div>
               <div>
                 <p className="text-[10px] text-slate-500 uppercase mb-2 font-bold tracking-wide">Recent</p>
                 {incidents.slice(0, 1).map(inc => (
                   <div key={inc.id} className="text-sm bg-slate-800/30 p-3 rounded border border-slate-800">
                     <span className="font-bold text-orange-400">{inc.type.replace('_', ' ')}</span>
                     <p className="text-slate-300 mt-1">{inc.description}</p>
                     <div className="text-xs text-slate-600 mt-2">{inc.location} • {inc.time}</div>
                   </div>
                 ))}
               </div>
             </div>
           </Card>
        </div>

        {/* 4. Crew, Log & Info (Right Col) */}
        <div className="space-y-6">
          
          {/* Quick Actions / Shortcuts - More subtle buttons */}
          <div className="grid grid-cols-2 gap-3">
            <button onClick={() => setIsLogModalOpen(true)} className="p-4 bg-slate-900 border border-slate-800 hover:bg-slate-800 hover:border-blue-500/30 rounded-xl flex flex-col items-center justify-center gap-2 transition-all group">
              <BookOpen className="w-5 h-5 text-blue-500" />
              <span className="text-xs font-bold text-slate-400 group-hover:text-slate-200">Log Entry</span>
            </button>
            
            <button 
              onClick={() => setCurrentView('MAINTENANCE')}
              className="p-4 bg-slate-900 border border-slate-800 hover:bg-slate-800 hover:border-green-500/30 rounded-xl flex flex-col items-center justify-center gap-2 transition-all group"
            >
              <Wrench className="w-5 h-5 text-green-500" />
              <span className="text-xs font-bold text-slate-400 group-hover:text-slate-200">Maintenance</span>
            </button>

            <button className="p-4 bg-slate-900 border border-slate-800 hover:bg-slate-800 hover:border-orange-500/30 rounded-xl flex flex-col items-center justify-center gap-2 transition-all group">
              <FileText className="w-5 h-5 text-orange-500" />
              <span className="text-xs font-bold text-slate-400 group-hover:text-slate-200">Documents</span>
            </button>
            <button className="p-4 bg-slate-900 border border-slate-800 hover:bg-slate-800 hover:border-purple-500/30 rounded-xl flex flex-col items-center justify-center gap-2 transition-all group">
              <Shield className="w-5 h-5 text-purple-500" />
              <span className="text-xs font-bold text-slate-400 group-hover:text-slate-200">Drills</span>
            </button>
          </div>

          {/* Crew Watch */}
          <Card className="bg-slate-900 border-slate-800">
            <div className="flex items-center gap-2 mb-4 text-white font-bold text-sm uppercase tracking-wide">
              <Users className="w-4 h-4 text-blue-500" /> Watch Schedule
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between p-3 bg-slate-800/50 rounded border-l-2 border-green-500">
                <div>
                   <div className="text-sm font-bold text-slate-200">08:00 - 12:00</div>
                   <div className="text-xs text-slate-500 mt-0.5">OOW: S. Connor • Eng: M. Ross</div>
                </div>
                <div className="px-2 py-0.5 bg-green-950/30 text-green-500 border border-green-900/50 text-[10px] rounded font-bold uppercase tracking-wide">Now</div>
              </div>
              <div className="flex items-center justify-between p-3 bg-slate-800/30 rounded border border-slate-800 opacity-60">
                <div>
                   <div className="text-sm font-bold text-slate-300">12:00 - 16:00</div>
                   <div className="text-xs text-slate-500 mt-0.5">OOW: J. Smith • Eng: T. Stark</div>
                </div>
                <div className="text-[10px] text-slate-600 uppercase font-bold">Next</div>
              </div>
            </div>
          </Card>

          {/* Recent Logs Feed (Mini) */}
          <Card className="bg-slate-900 border-slate-800 h-[220px] overflow-hidden flex flex-col" noPadding>
             <div className="px-4 py-3 border-b border-slate-800 flex justify-between items-center bg-slate-800/50">
               <h3 className="text-sm font-bold text-slate-300">Recent Logs</h3>
               <span className="text-[10px] bg-slate-800 px-1.5 py-0.5 rounded text-slate-500">{logs.length}</span>
             </div>
             <div className="overflow-y-auto p-4 space-y-4 flex-1">
               {logs.map(log => (
                 <div key={log.id} className="text-sm border-l-2 border-slate-700 pl-3">
                   <div className="flex justify-between text-[10px] text-slate-500 mb-1 uppercase tracking-wide">
                     <span>{log.timestamp} • {log.author}</span>
                     <span>{log.type}</span>
                   </div>
                   <p className="text-slate-400 leading-snug text-xs">{log.entry}</p>
                 </div>
               ))}
             </div>
          </Card>

        </div>
      </div>

      {/* Quick AI Ask Panel - Cleaned up */}
      <div className="fixed bottom-6 right-6 left-6 md:left-auto md:w-96 z-30">
        <div className="bg-slate-900 border border-slate-700 rounded-lg shadow-2xl p-3 flex flex-col gap-2">
           {!isQuickAskOpen ? (
             <div 
               onClick={() => setIsQuickAskOpen(true)}
               className="flex items-center gap-3 cursor-pointer text-slate-400 hover:text-white transition-colors"
             >
               <div className="p-1.5 bg-slate-800 rounded border border-slate-700 text-blue-400">
                 <Sparkles className="w-4 h-4" />
               </div>
               <span className="font-medium text-xs">Ask Assistant...</span>
             </div>
           ) : (
             <div className="animate-in slide-in-from-bottom-5 duration-200">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-bold text-blue-500 uppercase tracking-wide">AI Assistant</span>
                  <button onClick={() => setIsQuickAskOpen(false)} className="text-slate-500 hover:text-white">✕</button>
                </div>
                <input 
                  autoFocus
                  placeholder="Search procedures..."
                  className="w-full bg-slate-800 border border-slate-600 rounded px-3 py-2 text-sm text-white focus:border-blue-500 outline-none placeholder-slate-600"
                />
             </div>
           )}
        </div>
      </div>

      {/* --- Modals (Cleaned styles) --- */}

      {/* 1. Add Log Entry Modal */}
      <Modal isOpen={isLogModalOpen} onClose={() => setIsLogModalOpen(false)} title="New Log Entry">
        <form onSubmit={handleAddLog} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Time</label>
              <input disabled value={new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})} className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-slate-500 text-sm cursor-not-allowed" />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Position</label>
              <input disabled value="42°32'N 006°12'E" className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-slate-500 text-sm cursor-not-allowed" />
            </div>
          </div>
          
          <div>
            <label className="block text-sm text-slate-300 mb-1">Entry Details</label>
            <textarea 
              required
              rows={4}
              value={newLogEntry}
              onChange={(e) => setNewLogEntry(e.target.value)}
              placeholder="Observation, event, or status change..."
              className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-white text-sm focus:border-blue-500 outline-none placeholder-slate-600"
            />
          </div>

          <div>
             <label className="block text-sm text-slate-300 mb-1">Handover Notes</label>
             <textarea 
              rows={2}
              value={newLogHandover}
              onChange={(e) => setNewLogHandover(e.target.value)}
              placeholder="Instructions for relief..."
              className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-white text-sm focus:border-blue-500 outline-none placeholder-slate-600"
            />
          </div>

          <div className="flex items-center gap-2 pt-2">
            <input type="checkbox" id="sync" defaultChecked className="rounded bg-slate-900 border-slate-700" />
            <label htmlFor="sync" className="text-sm text-slate-400">Sync to shore</label>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-800 mt-4">
            <Button type="button" variant="ghost" onClick={() => setIsLogModalOpen(false)}>Cancel</Button>
            <Button type="submit">
              Save Entry
            </Button>
          </div>
        </form>
      </Modal>

      {/* 2. Report Incident Modal */}
      <Modal isOpen={isIncidentModalOpen} onClose={() => setIsIncidentModalOpen(false)} title="Report Incident">
        <form onSubmit={handleAddIncident} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Classification</label>
            <div className="grid grid-cols-3 gap-2">
              {(['INCIDENT', 'NEAR_MISS', 'OBSERVATION'] as const).map(type => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setNewIncidentType(type)}
                  className={`py-2 text-xs font-bold rounded border transition-colors ${newIncidentType === type ? 'bg-slate-200 text-slate-900 border-white' : 'bg-slate-900 border-slate-700 text-slate-500 hover:border-slate-500'}`}
                >
                  {type.replace('_', ' ')}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm text-slate-300 mb-1">Location</label>
            <input 
              required
              value={newIncidentLoc}
              onChange={(e) => setNewIncidentLoc(e.target.value)}
              placeholder="Specific area..."
              className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-white text-sm focus:border-blue-500 outline-none placeholder-slate-600"
            />
          </div>

          <div>
            <label className="block text-sm text-slate-300 mb-1">Description</label>
            <textarea 
              required
              rows={3}
              value={newIncidentDesc}
              onChange={(e) => setNewIncidentDesc(e.target.value)}
              placeholder="What happened?"
              className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-white text-sm focus:border-blue-500 outline-none placeholder-slate-600"
            />
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <Button type="button" variant="ghost" onClick={() => setIsIncidentModalOpen(false)}>Cancel</Button>
            <Button type="submit" variant="danger">
              Submit Report
            </Button>
          </div>
        </form>
      </Modal>

    </div>
  );
};
