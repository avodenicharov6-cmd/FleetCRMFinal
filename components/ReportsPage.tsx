import React from 'react';
import { Card } from './ui/Card';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import { ArrowUpRight, ArrowDownRight, Download, Filter, FileText } from 'lucide-react';
import { Button } from './ui/Button';

export const ReportsPage: React.FC = () => {
  // Mock data specifically for reports
  const annualRevenueData = [
    { name: 'Jan', revenue: 65000, expenses: 40000 },
    { name: 'Feb', revenue: 59000, expenses: 38000 },
    { name: 'Mar', revenue: 80000, expenses: 45000 },
    { name: 'Apr', revenue: 81000, expenses: 42000 },
    { name: 'May', revenue: 96000, expenses: 50000 },
    { name: 'Jun', revenue: 110000, expenses: 60000 },
    { name: 'Jul', revenue: 130000, expenses: 65000 },
    { name: 'Aug', revenue: 140000, expenses: 68000 },
    { name: 'Sep', revenue: 115000, expenses: 55000 },
    { name: 'Oct', revenue: 90000, expenses: 48000 },
    { name: 'Nov', revenue: 75000, expenses: 42000 },
    { name: 'Dec', revenue: 85000, expenses: 50000 },
  ];

  const categoryData = [
    { name: 'Crew Payroll', value: 45, color: '#0071E3' },
    { name: 'Maintenance', value: 25, color: '#34C759' },
    { name: 'Fuel', value: 15, color: '#FF9F0A' },
    { name: 'Port Fees', value: 10, color: '#AF52DE' },
    { name: 'Provisions', value: 5, color: '#FF3B30' },
  ];

  const reportCards = [
    { label: 'Total Annual Revenue', value: '$1.25M', change: 12.5, trend: 'up' as const },
    { label: 'Operational Costs', value: '$845K', change: -3.2, trend: 'down' as const },
    { label: 'Net Profit Margin', value: '32.4%', change: 5.1, trend: 'up' as const },
    { label: 'Avg Charter Value', value: '$125K', change: 1.8, trend: 'up' as const },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Executive Reports</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Financial performance and operational analytics.</p>
        </div>
        <div className="flex space-x-3">
          <Button variant="secondary" className="flex items-center space-x-2">
            <Filter className="w-4 h-4" />
            <span>Filter</span>
          </Button>
          <Button className="flex items-center space-x-2">
            <Download className="w-4 h-4" />
            <span>Export PDF</span>
          </Button>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {reportCards.map((kpi, index) => (
          <Card key={index} className="relative overflow-hidden">
            <div className="flex justify-between items-start mb-4">
              <span className="text-sm font-medium text-gray-500 dark:text-gray-400">{kpi.label}</span>
              <span className={`
                flex items-center text-xs font-medium px-2 py-1 rounded-full
                ${kpi.trend === 'up' 
                  ? 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400' 
                  : 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400' // Keeping simple for now
                }
              `}>
                {kpi.change > 0 ? <ArrowUpRight className="w-3 h-3 mr-1" /> : <ArrowDownRight className="w-3 h-3 mr-1" />}
                {Math.abs(kpi.change)}%
              </span>
            </div>
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">{kpi.value}</div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Revenue Chart */}
        <div className="lg:col-span-2">
          <Card className="h-[400px] flex flex-col">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Financial Overview (YTD)</h3>
            </div>
            <div className="flex-1 w-full min-h-0">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={annualRevenueData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorReportRev" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0071E3" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#0071E3" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorReportExp" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#FF3B30" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#FF3B30" stopOpacity={0}/>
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
                      backgroundColor: 'rgba(255, 255, 255, 0.9)', 
                      borderRadius: '8px',
                      border: '1px solid #E5E7EB',
                      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' 
                    }}
                  />
                  <Area type="monotone" dataKey="revenue" stroke="#0071E3" strokeWidth={2} fillOpacity={1} fill="url(#colorReportRev)" name="Revenue" />
                  <Area type="monotone" dataKey="expenses" stroke="#FF3B30" strokeWidth={2} fillOpacity={1} fill="url(#colorReportExp)" name="Expenses" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>

        {/* Expense Breakdown */}
        <div className="lg:col-span-1">
          <Card className="h-[400px] flex flex-col">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Expense Distribution</h3>
            <div className="flex-1 w-full min-h-0 relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                        backgroundColor: 'rgba(255, 255, 255, 0.9)', 
                        borderRadius: '8px',
                        border: 'none',
                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' 
                      }}
                  />
                </PieChart>
              </ResponsiveContainer>
              {/* Center Text overlay */}
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-3xl font-bold text-gray-900 dark:text-white">100%</span>
                <span className="text-xs text-gray-500">Total</span>
              </div>
            </div>
            <div className="mt-4 space-y-2">
              {categoryData.map((item, index) => (
                <div key={index} className="flex justify-between items-center text-sm">
                  <div className="flex items-center">
                    <div className="w-2 h-2 rounded-full mr-2" style={{ backgroundColor: item.color }}></div>
                    <span className="text-gray-600 dark:text-gray-400">{item.name}</span>
                  </div>
                  <span className="font-medium text-gray-900 dark:text-white">{item.value}%</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      <Card>
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Generated Reports</h3>
          <Button variant="ghost" size="sm">View All</Button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-gray-100 dark:border-white/5">
                <th className="pb-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Report Name</th>
                <th className="pb-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Date Generated</th>
                <th className="pb-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Generated By</th>
                <th className="pb-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                <th className="pb-3 text-xs font-medium text-gray-500 uppercase tracking-wider text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-white/5">
              {[
                { name: 'Q4 2025 Financial Summary', date: 'Jan 15, 2026', by: 'Alex Morgan', type: 'Financial' },
                { name: 'Annual Crew Turnover Analysis', date: 'Jan 10, 2026', by: 'Sarah Jenkins', type: 'HR' },
                { name: 'M/Y Eclipse Maintenance Log', date: 'Jan 05, 2026', by: 'Mike Ross', type: 'Technical' },
                { name: 'Charter Performance Review', date: 'Dec 28, 2025', by: 'Alex Morgan', type: 'Operational' },
              ].map((report, i) => (
                <tr key={i} className="group hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                  <td className="py-4 flex items-center">
                    <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded text-blue-600 dark:text-blue-400 mr-3">
                      <FileText className="w-4 h-4" />
                    </div>
                    <span className="font-medium text-gray-900 dark:text-white">{report.name}</span>
                  </td>
                  <td className="py-4 text-sm text-gray-500">{report.date}</td>
                  <td className="py-4 text-sm text-gray-500">{report.by}</td>
                  <td className="py-4 text-sm">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800 dark:bg-white/10 dark:text-gray-300">
                      {report.type}
                    </span>
                  </td>
                  <td className="py-4 text-right">
                    <Button variant="ghost" size="sm" className="text-blue-600 hover:text-blue-700 hover:bg-blue-50">
                      Download
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};