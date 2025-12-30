
import { Task, CalendarEvent, KPIMetric, DepartmentConfig, Employee, LogEntry, Alarm, Permit, Incident } from './types';
import { Anchor, DollarSign, Ship, Briefcase } from 'lucide-react';

export const DEPARTMENTS: Record<string, DepartmentConfig> = {
  agent: {
    id: 'agent',
    label: 'Agent Space',
    color: 'gray',
    hex: '#000000',
    icon: Anchor,
    taskColumns: [
      { id: 'TODO', title: 'To Do' },
      { id: 'IN_PROGRESS', title: 'In Progress' },
      { id: 'IN_REVIEW', title: 'In Review' },
      { id: 'DONE', title: 'Done' }
    ]
  },
  finance: {
    id: 'finance',
    label: 'Finance',
    color: 'blue',
    hex: '#0071E3',
    icon: DollarSign,
    taskColumns: [
      { id: 'INVOICING', title: 'Invoicing' },
      { id: 'ACCOUNTS_PAYABLE', title: 'Accounts Payable' },
      { id: 'CASH_OPS', title: 'Cash Operations' },
      { id: 'REPORTING', title: 'Reporting' },
      { id: 'COMPLETED', title: 'Completed' }
    ]
  },
  crewing: {
    id: 'crewing',
    label: 'Crewing',
    color: 'green',
    hex: '#1F8B56',
    icon: Ship,
    taskColumns: [
      { id: 'RECRUITMENT', title: 'Recruitment' },
      { id: 'CONTRACTS', title: 'Contracts' },
      { id: 'TRAINING', title: 'Training' },
      { id: 'ROTATION', title: 'Rotation' },
      { id: 'ACTIVE', title: 'Active' },
      { id: 'COMPLETED', title: 'Completed' }
    ]
  },
  hr: {
    id: 'hr',
    label: 'HR',
    color: 'purple',
    hex: '#9C27B0',
    icon: Briefcase,
    taskColumns: [
      { id: 'RECRUITMENT', title: 'Recruitment' },
      { id: 'ONBOARDING', title: 'Onboarding' },
      { id: 'TRAINING', title: 'Training' },
      { id: 'PERFORMANCE', title: 'Performance' },
      { id: 'COMPLETED', title: 'Completed' }
    ]
  }
};

export const MOCK_EMPLOYEES: Employee[] = [
  {
    id: '1',
    name: 'Tom Johnson',
    mobile: '656 72 39 321',
    dateHired: 'Jan 15, 2021',
    position: 'Manager',
    department: 'Financial',
    idNumber: '000000001',
    status: 'Active'
  },
  {
    id: '2',
    name: 'Jacob Ramirez',
    mobile: '643 76 39 000',
    dateHired: 'Mar 7, 2022',
    position: 'Representative',
    department: 'Customer Experience',
    idNumber: '000000032',
    status: 'Pending'
  },
  {
    id: '3',
    name: 'Olivia Patel',
    mobile: '621 72 39 234',
    dateHired: 'May 20, 2015',
    position: 'Financial Analyst',
    department: 'Financial',
    idNumber: '000000056',
    status: 'Pending'
  },
  {
    id: '4',
    name: 'Ethan Nguyen',
    mobile: '611 72 39 875',
    dateHired: 'Jan 15, 2021',
    position: 'Financial Analyst',
    department: 'Financial',
    idNumber: '000000023',
    status: 'Active'
  },
  {
    id: '5',
    name: 'Ava Mitchell',
    mobile: '567 72 39 213',
    dateHired: 'Sep 5, 2022',
    position: 'Manager',
    department: 'Product Innovation',
    idNumber: '000000151',
    status: 'Active'
  },
  {
    id: '6',
    name: 'Liam Carter',
    mobile: '096 72 39 926',
    dateHired: 'Oct 30, 2021',
    position: 'Manager',
    department: 'Product Innovation',
    idNumber: '000000012',
    status: 'On Leave'
  },
  {
    id: '7',
    name: 'Sophia Gonzales',
    mobile: '127 72 39 320',
    dateHired: 'Dec 18, 2018',
    position: 'Representative',
    department: 'Financial',
    idNumber: '000000076',
    status: 'Active'
  },
  {
    id: '8',
    name: 'Mia Sullivan',
    mobile: '076 72 39 111',
    dateHired: 'Apr 12, 2021',
    position: 'Product Designer',
    department: 'IT Solutions Division',
    idNumber: '000000100',
    status: 'Active'
  }
];

export const MOCK_TASKS: Task[] = [
  // ... existing tasks (kept brief for this response) ...
  {
    id: 't-1',
    title: 'Review Charter Contract - M/Y Eclipse',
    description: 'Finalize terms for the July Mediterranean charter.',
    priority: 'HIGH',
    status: 'TODO',
    assignee: 'JS',
    dueDate: '2026-02-10',
    vessel: 'M/Y Eclipse',
    department: 'agent'
  },
  // Finance Tasks
  {
    id: 'f-1',
    title: 'Invoice for Client ABC Corp',
    description: 'Charter ID: CH-2026-001. Verify incidental charges before sending.',
    priority: 'HIGH',
    status: 'INVOICING',
    assignee: 'SM',
    dueDate: '2026-01-31',
    department: 'finance',
    amount: '$25,000',
    relatedEntity: 'ABC Corp'
  },
  // Crewing Tasks
  {
    id: 'c-1',
    title: 'Schedule STCW Safety Training',
    description: 'Advanced Fire Safety course for 6 crew members.',
    priority: 'HIGH',
    status: 'TRAINING',
    assignee: 'MK',
    dueDate: '2026-02-15',
    department: 'crewing',
    vessel: 'M/Y Serenity',
    relatedEntity: '6 Crew'
  },
  // HR Tasks
  {
    id: 'h-1',
    title: 'Prepare Offer Letter - Jane Doe',
    description: 'Standard contract for Senior Steward position.',
    priority: 'HIGH',
    status: 'ONBOARDING',
    assignee: 'RH',
    dueDate: '2026-01-30',
    department: 'hr',
    relatedEntity: 'Jane Doe'
  }
];

export const MOCK_EVENTS: CalendarEvent[] = [
  {
    id: 'e-1',
    title: 'Owner Meeting',
    start: new Date(new Date().setHours(10, 0)),
    end: new Date(new Date().setHours(11, 30)),
    type: 'MEETING',
    location: 'Office / Zoom'
  },
  {
    id: 'e-2',
    title: 'M/Y Eclipse Charter Start',
    start: new Date(new Date().setDate(new Date().getDate() + 2)),
    end: new Date(new Date().setDate(new Date().getDate() + 9)),
    type: 'CHARTER',
    location: 'Monaco'
  }
];

// Dashboard Data Mocks
export const DASHBOARD_DATA = {
  agent: {
    kpis: [
      { label: 'Active Charters', value: '3', change: 12, trend: 'up' as const },
      { label: 'Fleet Availability', value: '85%', change: -5, trend: 'down' as const },
      { label: 'Pending Maintenance', value: '12', change: 0, trend: 'neutral' as const },
      { label: 'Monthly Revenue', value: '$1.2M', change: 8, trend: 'up' as const },
    ],
    chart: [
      { name: 'Jan', revenue: 4000, expenses: 2400 },
      { name: 'Feb', revenue: 3000, expenses: 1398 },
      { name: 'Mar', revenue: 2000, expenses: 9800 },
      { name: 'Apr', revenue: 2780, expenses: 3908 },
    ]
  },
  finance: {
    kpis: [
      { label: 'Cash Position', value: '$4.2M', change: 5, trend: 'up' as const },
      { label: 'Pending Invoices', value: '$125K', change: -12, trend: 'down' as const },
      { label: 'Budget Util', value: '42%', change: 2, trend: 'neutral' as const },
      { label: 'YTD Profit', value: '18%', change: 1.5, trend: 'up' as const },
    ],
    chart: [
      { name: 'W1', revenue: 150000, expenses: 80000 },
      { name: 'W2', revenue: 120000, expenses: 95000 },
      { name: 'W3', revenue: 180000, expenses: 60000 },
      { name: 'W4', revenue: 200000, expenses: 110000 },
    ]
  },
  crewing: {
    kpis: [
      { label: 'Active Crew', value: '84', change: 4, trend: 'up' as const },
      { label: 'On Vacation', value: '12', change: 0, trend: 'neutral' as const },
      { label: 'Expiring Certs', value: '6', change: -2, trend: 'down' as const },
      { label: 'Open Positions', value: '3', change: 1, trend: 'neutral' as const },
    ],
    chart: [
      { name: 'Deck', revenue: 30, expenses: 0 },
      { name: 'Interior', revenue: 25, expenses: 0 },
      { name: 'Eng', revenue: 15, expenses: 0 },
      { name: 'Galley', revenue: 8, expenses: 0 },
    ]
  },
  hr: {
    kpis: [
      { label: 'Headcount', value: '112', change: 2, trend: 'up' as const },
      { label: 'Open Roles', value: '5', change: 1, trend: 'neutral' as const },
      { label: 'eNPS Score', value: '62', change: 5, trend: 'up' as const },
      { label: 'Training Rate', value: '94%', change: 3, trend: 'up' as const },
    ],
    chart: [
      { name: 'Q1', revenue: 12, expenses: 2 }, // Hires vs Exits
      { name: 'Q2', revenue: 8, expenses: 1 },
      { name: 'Q3', revenue: 15, expenses: 4 },
      { name: 'Q4', revenue: 10, expenses: 2 },
    ]
  }
};

// --- Onboard Specific Mocks ---

export const MOCK_ALARMS: Alarm[] = [
  { id: 'a1', severity: 'CRITICAL', system: 'Main Engine 1', message: 'High Coolant Temp', time: '09:42', status: 'ACTIVE' },
  { id: 'a2', severity: 'WARNING', system: 'Generator 2', message: 'Fuel Pressure Low', time: '08:15', status: 'ACTIVE' },
];

export const MOCK_PERMITS: Permit[] = [
  { id: 'p1', type: 'Hot Work', location: 'Engine Room', expiresAt: '16:00', status: 'ACTIVE', holder: 'Chief Eng' },
];

export const MOCK_LOGS: LogEntry[] = [
  { id: 'l1', timestamp: '08:00', position: '42°32\'N 006°12\'E', entry: 'Watch handover completed. Sea state calm.', author: 'OOW', type: 'HANDOVER', status: 'SYNCED' },
  { id: 'l2', timestamp: '06:00', position: '42°30\'N 006°10\'E', entry: 'Morning rounds complete. No issues found.', author: 'Chief Eng', type: 'ROUTINE', status: 'SYNCED' },
];

export const MOCK_INCIDENTS: Incident[] = [
  { id: 'i1', type: 'NEAR_MISS', description: 'Slippery deck on Port Side', location: 'Main Deck', time: 'Yesterday', status: 'OPEN' },
];
