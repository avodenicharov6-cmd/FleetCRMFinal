import React from 'react';
import { Card } from './ui/Card';
import { Department } from '../types';
import { DASHBOARD_DATA, DEPARTMENTS } from '../constants';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { ArrowUpRight, ArrowDownRight, MoreHorizontal, Activity, Radar, Database } from 'lucide-react';

interface DashboardProps {
  department: Department;
}

// 3D Fleet Status Visualizer Component
const FleetVisualizer = () => {
  return (
    <div className="h-full w-full flex items-center justify-center relative overflow-hidden bg-black/40 rounded-lg border border-white/5">
      {/* Grid Floor */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:20px_20px] [transform:perspective(500px)_rotateX(60deg)_translateY(100px)_scale(2)] opacity-50"></div>
      
      {/* Rotating Core */}
      <div className="relative w-32 h-32 preserve-3d animate-spin-slow">
        {/* Wireframe Cube/Shape representing Fleet Data */}
        <div className="absolute inset-0 border border-brand/30 bg-brand/5 [transform:translateZ(16px)]"></div>
        <div className="absolute inset-0 border border-brand/30 bg-brand/5 [transform:rotateY(90deg)_translateZ(16px)]"></div>
        <div className="absolute inset-0 border border-brand/30 bg-brand/5 [transform:rotateY(180deg)_translateZ(16px)]"></div>
        <div className="absolute inset-0 border border-brand/30 bg-brand/5 [transform:rotateY(-90deg)_translateZ(16px)]"></div>
        <div className="absolute inset-0 border border-brand/30 bg-brand/5 [transform:rotateX(90deg)_translateZ(16px)]"></div>
        <div className="absolute inset-0 border border-brand/30 bg-brand/5 [transform:rotateX(-90deg)_translateZ(16px)]"></div>
      </div>

      {/* Orbiting Elements */}
      <div className="absolute w-48 h-48 border border-white/10 rounded-full animate-spin [animation-duration:10s] border-dashed"></div>
      <div className="absolute w-64 h-64 border border-white/5 rounded-full animate-spin [animation-duration:15s] border-dashed direction-reverse"></div>

      {/* Data Overlays */}
      <div className="absolute top-4 left-4 text-xs font-mono text-brand flex items-center gap-2">
        <span className="w-2 h-2 bg-brand rounded-full animate-pulse"></span>
        LIVE FEED
      </div>
      <div className="absolute bottom-4 right-4 text-[10px] font-mono text-zinc-500">
        SYS.NOMINAL
      </div>
    </div>
  );
};

export const Dashboard: React.FC<DashboardProps> = ({ department }) => {
  const data = DASHBOARD_DATA[department as keyof typeof DASHBOARD_DATA] || DASHBOARD_DATA.agent;
  const config = DEPARTMENTS[department] || DEPARTMENTS.agent;

  return (
    <div className="space-y-6 animate-fade-in pb-10">
      <div className="flex justify-between items-end border-b border-white/5 pb-6">
        <div>
          <div className="flex items-center space-x-3 mb-2">
             <div className="p-2 bg-brand/10 border border-brand/20 rounded text-brand">
               <config.icon className="w-6 h-6" />
             </div>
             <h1 className="text-3xl font-bold text-white tracking-tight">{config.label}</h1>
          </div>
          <p className="text-zinc-400 font-mono text-sm pl-1">
             System Status: <span className="text-brand">ONLINE</span> • Latency: 12ms
          </p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white/5 border border-white/10 rounded hover:bg-white/10 text-xs font-mono text-white transition-colors">
            EXPORT_LOGS
          </button>
          <button className="px-4 py-2 bg-brand text-black rounded font-medium text-sm hover:bg-brand/90 transition-colors shadow-[0_0_15px_-3px_rgba(0,229,153,0.4)]">
            Create Report
          </button>
        </div>
      </div>

      {/* Hero Section with 3D Visualizer */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[320px]">
        {/* Left: 3D Fleet Status */}
        <Card className="lg:col-span-1 p-0 overflow-hidden relative group" noPadding highlight>
          <FleetVisualizer />
          <div className="absolute inset-0 pointer-events-none border border-brand/20 rounded-lg group-hover:border-brand/40 transition-colors"></div>
        </Card>

        {/* Right: Primary Metrics Chart */}
        <Card className="lg:col-span-2 flex flex-col relative">
          <div className="flex justify-between items-center mb-6 z-10">
            <h3 className="text-sm font-mono font-medium text-zinc-400 uppercase tracking-wider">
              {department === 'crewing' ? 'Distribution Metrics' : 'Performance Telemetry'}
            </h3>
            <div className="flex gap-2">
              {['1H', '24H', '7D', '30D'].map(range => (
                <button key={range} className={`text-[10px] px-2 py-1 rounded font-mono ${range === '7D' ? 'bg-brand/20 text-brand' : 'text-zinc-600 hover:text-zinc-300'}`}>
                  {range}
                </button>
              ))}
            </div>
          </div>
          
          <div className="flex-1 w-full min-h-0 z-10">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data.chart}>
                <defs>
                  <linearGradient id="colorBrand" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00E599" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#00E599" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#52525b', fontSize: 10, fontFamily: 'JetBrains Mono'}} 
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#52525b', fontSize: 10, fontFamily: 'JetBrains Mono'}} 
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#09090b', 
                    borderColor: '#27272a',
                    borderRadius: '4px',
                    fontFamily: 'JetBrains Mono',
                    fontSize: '12px'
                  }}
                  itemStyle={{ color: '#fff' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="#00E599" 
                  strokeWidth={2} 
                  fillOpacity={1} 
                  fill="url(#colorBrand)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          
          {/* Background grid lines for technical feel */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"></div>
        </Card>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {data.kpis.map((kpi, index) => (
          <Card key={index} className="relative overflow-hidden hover:bg-white/[0.02] transition-colors">
            <div className="flex justify-between items-start mb-3">
              <span className="text-xs font-mono text-zinc-500 uppercase">{kpi.label}</span>
              {kpi.trend === 'up' ? (
                <ArrowUpRight className="w-4 h-4 text-brand" />
              ) : kpi.trend === 'down' ? (
                <ArrowDownRight className="w-4 h-4 text-red-500" />
              ) : (
                <Activity className="w-4 h-4 text-zinc-600" />
              )}
            </div>
            <div className="flex items-end justify-between">
              <div className="text-2xl font-bold text-white font-mono tracking-tight">{kpi.value}</div>
              <span className={`
                text-[10px] font-mono px-1.5 py-0.5 rounded
                ${kpi.trend === 'up' ? 'bg-brand/10 text-brand' : 
                  kpi.trend === 'down' ? 'bg-red-500/10 text-red-500' : 
                  'bg-zinc-800 text-zinc-400'}
              `}>
                {kpi.change > 0 ? '+' : ''}{kpi.change}%
              </span>
            </div>
          </Card>
        ))}
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="min-h-[300px]">
          <div className="flex items-center justify-between mb-6 border-b border-white/5 pb-4">
            <div className="flex items-center gap-2">
              <Radar className="w-4 h-4 text-brand" />
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Active Operations</h3>
            </div>
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
          </div>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-white/[0.02] border border-white/5 rounded hover:border-brand/20 transition-colors group">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-zinc-800 flex items-center justify-center font-mono text-xs text-zinc-400 group-hover:text-brand transition-colors">
                    OP{i}
                  </div>
                  <div>
                    <div className="text-sm font-medium text-zinc-200">Refueling Protocol</div>
                    <div className="text-[10px] font-mono text-zinc-500">M/Y Eclipse • Sector 4</div>
                  </div>
                </div>
                <div className="h-1 w-24 bg-zinc-800 rounded-full overflow-hidden">
                  <div className="h-full bg-brand w-2/3"></div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="min-h-[300px]">
          <div className="flex items-center justify-between mb-6 border-b border-white/5 pb-4">
            <div className="flex items-center gap-2">
              <Database className="w-4 h-4 text-zinc-400" />
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">System Logs</h3>
            </div>
          </div>
          <div className="font-mono text-xs space-y-2 text-zinc-400">
            <div className="flex gap-3">
              <span className="text-zinc-600">10:42:01</span>
              <span>Sync completed for <span className="text-brand">Finance_Module_v2</span></span>
            </div>
            <div className="flex gap-3">
              <span className="text-zinc-600">10:41:55</span>
              <span>User <span className="text-white">admin</span> initiated charter sequence</span>
            </div>
            <div className="flex gap-3">
              <span className="text-zinc-600">10:40:12</span>
              <span>Alert: Weather warning in <span className="text-yellow-500">Region MED-West</span></span>
            </div>
            <div className="flex gap-3">
              <span className="text-zinc-600">10:38:00</span>
              <span className="text-brand/50">Auto-scaling infrastructure...</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};