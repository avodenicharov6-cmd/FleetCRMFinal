export type Department = 'agent' | 'finance' | 'crewing' | 'hr' | 'operations' | 'charter' | 'maintenance';

export type NavSection = 'dashboard' | 'tasks' | 'calendar' | 'ai-assistant' | 'contacts' | 'reports' | 'settings';

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: 'HIGH' | 'MEDIUM' | 'LOW';
  status: string; // Dynamic status based on department columns
  assignee: string;
  dueDate: string;
  vessel?: string;
  department: Department;
  amount?: string; // For finance tasks
  relatedEntity?: string; // For HR/Crewing (e.g., Crew Name)
}

export interface Employee {
  id: string;
  name: string;
  avatar?: string;
  mobile: string;
  dateHired: string;
  position: string;
  department: string;
  idNumber: string; // IQAMA/ID
  status: 'Active' | 'Pending' | 'On Leave';
}

export interface CalendarEvent {
  id: string;
  title: string;
  start: Date;
  end: Date;
  type: 'MEETING' | 'CHARTER' | 'MAINTENANCE';
  location?: string;
}

export interface KPIMetric {
  label: string;
  value: string;
  change: number; // Percentage
  trend: 'up' | 'down' | 'neutral';
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface DepartmentConfig {
  id: Department;
  label: string;
  color: string; // Tailwind color class base (e.g. 'blue')
  hex: string;
  taskColumns: { id: string; title: string }[];
  icon: any;
}