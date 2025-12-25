import React, { useState } from 'react';
import { Card } from './ui/Card';
import { MOCK_EMPLOYEES } from '../constants';
import { Search, SlidersHorizontal, Plus, Users, UserCheck, Clock, UserPlus } from 'lucide-react';
import { Button } from './ui/Button';
import { Modal } from './ui/Modal';
import { Employee } from '../types';

export const EmployeesPage: React.FC = () => {
  const [employees, setEmployees] = useState<Employee[]>(MOCK_EMPLOYEES);
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // New Employee State
  const [newName, setNewName] = useState('');
  const [newPosition, setNewPosition] = useState('');
  const [newDepartment, setNewDepartment] = useState('');
  const [newMobile, setNewMobile] = useState('');

  const filteredEmployees = employees.filter(emp => 
    emp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    emp.position.toLowerCase().includes(searchQuery.toLowerCase()) ||
    emp.department.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddEmployee = (e: React.FormEvent) => {
    e.preventDefault();
    const newEmployee: Employee = {
      id: Date.now().toString(),
      name: newName,
      position: newPosition,
      department: newDepartment,
      mobile: newMobile,
      dateHired: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      status: 'Active',
      idNumber: Math.floor(Math.random() * 100000000).toString().padStart(9, '0')
    };

    setEmployees([newEmployee, ...employees]);
    setIsModalOpen(false);
    setNewName('');
    setNewPosition('');
    setNewDepartment('');
    setNewMobile('');
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-[#B6F5C4] dark:bg-[#1a472a] rounded-xl p-6 relative overflow-hidden text-black dark:text-white flex flex-col justify-between h-32 shadow-sm transition-transform hover:scale-[1.02]">
           <div className="flex justify-between items-start">
             <h3 className="font-medium opacity-80">Total Users</h3>
             <div className="p-2 bg-white/30 dark:bg-black/20 rounded-full">
               <Users className="w-4 h-4" />
             </div>
           </div>
           <div className="text-4xl font-bold mt-2">{employees.length}</div>
        </div>

        <div className="bg-[#EBEBEB] dark:bg-[#1C1C1E] rounded-xl p-6 relative overflow-hidden flex flex-col justify-between h-32 shadow-sm border border-gray-200 dark:border-white/5 transition-transform hover:scale-[1.02]">
           <div className="flex justify-between items-start">
             <h3 className="font-medium text-gray-600 dark:text-gray-400">Active Status</h3>
             <div className="p-2 bg-white dark:bg-white/10 rounded-full">
               <UserCheck className="w-4 h-4 text-gray-600 dark:text-gray-300" />
             </div>
           </div>
           <div className="text-4xl font-bold text-gray-900 dark:text-white mt-2">
             {employees.filter(e => e.status === 'Active').length}
           </div>
        </div>

        <div className="bg-[#EBEBEB] dark:bg-[#1C1C1E] rounded-xl p-6 relative overflow-hidden flex flex-col justify-between h-32 shadow-sm border border-gray-200 dark:border-white/5 transition-transform hover:scale-[1.02]">
           <div className="flex justify-between items-start">
             <h3 className="font-medium text-gray-600 dark:text-gray-400">Pending</h3>
             <div className="p-2 bg-white dark:bg-white/10 rounded-full">
               <Clock className="w-4 h-4 text-gray-600 dark:text-gray-300" />
             </div>
           </div>
           <div className="text-4xl font-bold text-gray-900 dark:text-white mt-2">
             {employees.filter(e => e.status === 'Pending').length}
           </div>
        </div>
      </div>

      {/* Main Content Card */}
      <Card className="flex flex-col min-h-[600px] border-none shadow-sm" noPadding>
        
        {/* Header & Filters */}
        <div className="p-6 border-b border-gray-100 dark:border-white/5 bg-white dark:bg-[#1C1C1E]">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Employment Records</h1>
            <div className="flex items-center gap-3 w-full md:w-auto">
              <div className="relative flex-1 md:flex-initial group">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
                <input 
                  type="text" 
                  placeholder="Search employees..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-2.5 rounded-full border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/5 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none w-full md:w-64 transition-all text-sm text-gray-900 dark:text-white"
                />
              </div>
              <button className="p-2.5 rounded-full border border-gray-200 dark:border-white/10 hover:bg-gray-50 dark:hover:bg-white/5 text-gray-500 transition-colors">
                <SlidersHorizontal className="w-5 h-5" />
              </button>
              <Button 
                onClick={() => setIsModalOpen(true)}
                className="rounded-full px-6 bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/20"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Employee
              </Button>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            {['Status', 'Name', 'Department', 'Position'].map((filter) => (
              <button 
                key={filter} 
                className="px-4 py-2 bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-full text-sm font-medium text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-white/10 flex items-center transition-colors shadow-sm"
              >
                {filter}
                <span className="ml-2 text-gray-400">▼</span>
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto bg-white dark:bg-[#1C1C1E] flex-1">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-100 dark:border-white/5 bg-gray-50/50 dark:bg-white/5">
                <th className="py-4 px-6 text-sm font-medium text-gray-500 dark:text-gray-400 w-[20%]">Name</th>
                <th className="py-4 px-6 text-sm font-medium text-gray-500 dark:text-gray-400">Mobile</th>
                <th className="py-4 px-6 text-sm font-medium text-gray-500 dark:text-gray-400">Date hired</th>
                <th className="py-4 px-6 text-sm font-medium text-gray-500 dark:text-gray-400">Position</th>
                <th className="py-4 px-6 text-sm font-medium text-gray-500 dark:text-gray-400">Department</th>
                <th className="py-4 px-6 text-sm font-medium text-gray-500 dark:text-gray-400">ID/Iqama no</th>
                <th className="py-4 px-6 text-sm font-medium text-gray-500 dark:text-gray-400 text-center">Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredEmployees.length > 0 ? (
                filteredEmployees.map((employee) => (
                  <tr 
                    key={employee.id} 
                    className="group hover:bg-blue-50/50 dark:hover:bg-white/5 transition-colors border-b border-gray-50 dark:border-white/5 last:border-0"
                  >
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-gray-200 dark:bg-white/10 overflow-hidden flex-shrink-0 ring-2 ring-transparent group-hover:ring-blue-100 dark:group-hover:ring-white/10 transition-all">
                           {/* Placeholder Avatar */}
                           <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${employee.name}`} alt={employee.name} className="w-full h-full object-cover" />
                        </div>
                        <span className="font-medium text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{employee.name}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-sm text-gray-600 dark:text-gray-400 font-mono">{employee.mobile}</td>
                    <td className="py-4 px-6 text-sm text-gray-600 dark:text-gray-400">{employee.dateHired}</td>
                    <td className="py-4 px-6 text-sm text-gray-600 dark:text-gray-400">{employee.position}</td>
                    <td className="py-4 px-6 text-sm text-gray-600 dark:text-gray-400">{employee.department}</td>
                    <td className="py-4 px-6 text-sm text-gray-600 dark:text-gray-400 font-mono">{employee.idNumber}</td>
                    <td className="py-4 px-6 text-center">
                      <div className="flex justify-center">
                        <span className={`
                          w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-all
                          ${employee.status === 'Active' ? 'bg-[#E3FCEF] text-[#006644] ring-1 ring-[#006644]/20' : 
                            employee.status === 'Pending' ? 'bg-[#FFEBE6] text-[#BF2600] ring-1 ring-[#BF2600]/20' : 
                            'bg-[#DEEBFF] text-[#0747A6] ring-1 ring-[#0747A6]/20'}
                        `}>
                          {employee.status === 'Active' ? 'A' : employee.status === 'Pending' ? 'P' : 'H'}
                        </span>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-gray-500 dark:text-gray-400">
                    No employees found matching "{searchQuery}"
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        
        <div className="p-4 border-t border-gray-100 dark:border-white/5 bg-white dark:bg-[#1C1C1E] flex justify-end">
          <span className="text-sm text-gray-500">Showing {filteredEmployees.length} of {employees.length}</span>
        </div>

      </Card>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Add New Employee"
      >
        <form onSubmit={handleAddEmployee} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Full Name</label>
            <input 
              required
              type="text" 
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              className="w-full px-3 py-2 bg-gray-50 dark:bg-black/20 border border-gray-200 dark:border-white/10 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all dark:text-white"
              placeholder="e.g. Sarah Connor"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Position</label>
              <input 
                required
                type="text" 
                value={newPosition}
                onChange={(e) => setNewPosition(e.target.value)}
                className="w-full px-3 py-2 bg-gray-50 dark:bg-black/20 border border-gray-200 dark:border-white/10 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all dark:text-white"
                placeholder="e.g. Chief Steward"
              />
            </div>
            <div>
               <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Department</label>
               <input 
                required
                type="text" 
                value={newDepartment}
                onChange={(e) => setNewDepartment(e.target.value)}
                className="w-full px-3 py-2 bg-gray-50 dark:bg-black/20 border border-gray-200 dark:border-white/10 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all dark:text-white"
                placeholder="e.g. Interior"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Mobile Number</label>
            <input 
              required
              type="tel" 
              value={newMobile}
              onChange={(e) => setNewMobile(e.target.value)}
              className="w-full px-3 py-2 bg-gray-50 dark:bg-black/20 border border-gray-200 dark:border-white/10 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all dark:text-white"
              placeholder="e.g. 055 123 4567"
            />
          </div>
          
          <div className="pt-4 flex justify-end gap-3">
            <Button type="button" variant="secondary" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button type="submit">Add Employee</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};