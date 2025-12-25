import React from 'react';
import { Card } from './ui/Card';
import { Department } from '../types';
import { DASHBOARD_DATA, DEPARTMENTS } from '../constants';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { ArrowUpRight, ArrowDownRight, MoreHorizontal, AlertCircle, CheckCircle2, DollarSign, Users } from 'lucide-react';

interface DashboardProps {
  department: Department;
}

export const Dashboard: React.FC<DashboardProps> = ({ department }) => {
  const data = DASHBOARD_DATA[department as keyof typeof DASHBOARD_DATA] || DASHBOARD_DATA.agent;
  const config = DEPARTMENTS[department] || DEPARTMENTS.agent;

  const renderSpecificWidgets = () => {
    switch (department) {
      case 'finance':
        return (
          <>
             <div className="lg:col-span-1 space-y-6">
                <Card>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Upcoming Payables</h3>
                  <div className="space-y-4">
                    {[
                      { to: 'Marina Port Vell', amount: '$12,500', due: '2 Days', status: 'Pending' },
                      { to: 'Fuel Services Ltd', amount: '$45,000', due: '5 Days', status: 'Pending' },
                      { to: 'Crew Payroll', amount: '$142,000', due: '7 Days', status: 'Processing' },
                    ].map((item, i) => (
                      <div key={i} className="flex justify-between items-center p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-white/5 border border-transparent hover:border-gray-100 dark:hover:border-white/5">
                        <div>
                          <div className="font-medium text-gray-900 dark:text-white">{item.to}</div>
                          <div className="text-xs text-gray-500">Due in {item.due}</div>
                        </div>
                        <div className="text-right">
                          <div className="font-bold text-gray-900 dark:text-white">{item.amount}</div>
                          <span className="text-[10px] bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400 px-1.5 py-0.5 rounded">{item.status}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
             </div>
          </>
        );
      case 'crewing':
        return (
          <div className="lg:col-span-1 space-y-6">
             <Card>
               <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Certification Alerts</h3>
               <div className="space-y-3">
                 {[
                   { crew: 'John Smith', cert: 'ENG1 Medical', days: '2 days', urgent: true },
                   { crew: 'Sarah Connor', cert: 'STCW Basic', days: '14 days', urgent: false },
                   { crew: 'Mike Ross', cert: 'PB2', days: '20 days', urgent: false },
                 ].map((item, i) => (
                   <div key={i} className="flex items-start space-x-3 p-3 rounded-lg bg-red-50/50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/20">
                     <AlertCircle className={`w-5 h-5 ${item.urgent ? 'text-red-500' : 'text-amber-500'} flex-shrink-0 mt-0.5`} />
                     <div>
                       <div className="text-sm font-medium text-gray-900 dark:text-white">{item.cert} Expiring</div>
                       <div className="text-xs text-gray-500">{item.crew} • Due in {item.days}</div>
                     </div>
                   </div>
                 ))}
               </div>
             </Card>
          </div>
        );
      case 'hr':
         return (
          <div className="lg:col-span-1 space-y-6">
             <Card>
               <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Recruitment Pipeline</h3>
               <div className="space-y-4">
                 {[
                   { role: 'Chief Steward', candidates: 12, stage: 'Interview' },
                   { role: 'Deckhand', candidates: 45, stage: 'Screening' },
                   { role: '2nd Engineer', candidates: 3, stage: 'Offer' },
                 ].map((role, i) => (
                   <div key={i} className="group">
                     <div className="flex justify-between text-sm mb-1">
                       <span className="font-medium text-gray-900 dark:text-white">{role.role}</span>
                       <span className="text-purple-600 dark:text-purple-400">{role.candidates} Candidates</span>
                     </div>
                     <div className="w-full bg-gray-100 dark:bg-gray-800 rounded-full h-1.5 mb-1">
                       <div className="bg-purple-500 h-1.5 rounded-full" style={{ width: role.stage === 'Offer' ? '90%' : role.stage === 'Interview' ? '60%' : '30%' }}></div>
                     </div>
                     <div className="text-xs text-gray-500">{role.stage} Stage</div>
                   </div>
                 ))}
               </div>
               <button className="w-full mt-4 py-2 text-sm text-purple-600 dark:text-purple-400 border border-purple-200 dark:border-purple-900/30 rounded-lg hover:bg-purple-50 dark:hover:bg-purple-900/10 transition-colors">
                 View ATS
               </button>
             </Card>
          </div>
         );
      default:
        // Agent View
        return (
          <div className="lg:col-span-1 space-y-6">
             <Card>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Active Vessels</h3>
            <div className="space-y-4">
              {[
                { name: 'M/Y Eclipse', status: 'Charter', loc: 'Monaco', color: 'bg-green-500' },
                { name: 'S/Y Black Pearl', status: 'Maintenance', loc: 'Barcelona', color: 'bg-amber-500' },
                { name: 'M/Y Solar', status: 'Docked', loc: 'Miami', color: 'bg-gray-400' },
              ].map((vessel, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-white/5 transition-colors cursor-pointer border border-transparent hover:border-gray-100 dark:hover:border-white/5">
                  <div className="flex items-center space-x-3">
                    <div className={`w-2 h-2 rounded-full ${vessel.color}`}></div>
                    <div>
                      <div className="text-sm font-medium text-gray-900 dark:text-white">{vessel.name}</div>
                      <div className="text-xs text-gray-500">{vessel.loc}</div>
                    </div>
                  </div>
                  <span className="text-xs font-medium px-2 py-1 rounded bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-gray-300">
                    {vessel.status}
                  </span>
                </div>
              ))}
            </div>
          </Card>

          <Card className="
            dark:bg-gradient-to-br dark:from-gray-900 dark:to-black 
            text-gray-900 dark:text-white 
            dark:border-white/20
          ">
            <h3 className="text-lg font-semibold mb-2">Upcoming Inspection</h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">Lloyd's annual survey for M/Y Eclipse is due in 14 days.</p>
            <button className="
              w-full py-2 bg-gray-100 hover:bg-gray-200 border border-gray-200 text-gray-900
              dark:bg-white/10 dark:hover:bg-white/20 dark:border-white/10 dark:text-white
              rounded text-sm font-medium transition-colors
            ">
              View Checklist
            </button>
          </Card>
          </div>
        );
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-end">
        <div>
          <div className="flex items-center space-x-2 mb-1">
             <config.icon className="w-8 h-8" />
             <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{config.label} Dashboard</h1>
          </div>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
             {department === 'finance' ? 'Financial overview, cash flow, and budget tracking.' :
              department === 'crewing' ? 'Crew rotations, certifications, and compliance.' :
              department === 'hr' ? 'Recruitment pipeline and employee engagement.' :
              'Welcome back, here\'s what\'s happening today.'}
          </p>
        </div>
        <div className="text-sm text-gray-500 dark:text-gray-400">
          Last updated: Just now
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {data.kpis.map((kpi, index) => (
          <Card key={index} className="relative overflow-hidden group">
            <div className="flex justify-between items-start mb-4">
              <span className="text-sm font-medium text-gray-500 dark:text-gray-400">{kpi.label}</span>
              <span className={`
                flex items-center text-xs font-medium px-2 py-1 rounded-full
                ${kpi.trend === 'up' 
                  ? 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400' 
                  : kpi.trend === 'down'
                  ? 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400'
                  : 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300'
                }
              `}>
                {kpi.trend === 'up' && <ArrowUpRight className="w-3 h-3 mr-1" />}
                {kpi.trend === 'down' && <ArrowDownRight className="w-3 h-3 mr-1" />}
                {kpi.change > 0 ? '+' : ''}{kpi.change}%
              </span>
            </div>
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">{kpi.value}</div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <div className="lg:col-span-2">
          <Card className="h-[400px] flex flex-col">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                {department === 'crewing' ? 'Crew Distribution' : 'Performance Analytics'}
              </h3>
              <button className="text-gray-400 hover:text-gray-600 dark:hover:text-white">
                <MoreHorizontal className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 w-full min-h-0">
              <ResponsiveContainer width="100%" height="100%">
                {department === 'crewing' ? (
                  <BarChart data={data.chart}>
                     <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" className="dark:opacity-10" />
                     <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#6B7280', fontSize: 12}} dy={10} />
                     <YAxis axisLine={false} tickLine={false} tick={{fill: '#6B7280', fontSize: 12}} />
                     <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'rgba(255, 255, 255, 0.8)', 
                          backdropFilter: 'blur(10px)',
                          borderRadius: '8px',
                          border: '1px solid #E5E7EB',
                        }}
                        cursor={{fill: 'rgba(0,0,0,0.05)'}}
                      />
                     <Bar dataKey="revenue" fill={config.hex} radius={[4, 4, 0, 0]} />
                  </BarChart>
                ) : (
                  <AreaChart data={data.chart} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id={`colorMain${department}`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={config.hex} stopOpacity={0.3}/>
                        <stop offset="95%" stopColor={config.hex} stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" className="dark:opacity-10" />
                    <XAxis 
                      dataKey="name" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{fill: '#6B7280', fontSize: 12}} 
                      dy={10}
                    />
                    <YAxis 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{fill: '#6B7280', fontSize: 12}} 
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'rgba(255, 255, 255, 0.8)', 
                        backdropFilter: 'blur(10px)',
                        borderRadius: '8px',
                        border: '1px solid #E5E7EB',
                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' 
                      }}
                    />
                    <Area type="monotone" dataKey="revenue" stroke={config.hex} strokeWidth={2} fillOpacity={1} fill={`url(#colorMain${department})`} />
                    {department !== 'hr' && <Area type="monotone" dataKey="expenses" stroke="#82ca9d" strokeWidth={2} fillOpacity={1} fill="url(#colorExpenses)" />}
                  </AreaChart>
                )}
              </ResponsiveContainer>
            </div>
          </Card>
        </div>

        {/* Department Specific Side Panel */}
        {renderSpecificWidgets()}
      </div>
    </div>
  );
};