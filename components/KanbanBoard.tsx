import React, { useState } from 'react';
import { Task, Department } from '../types';
import { MOCK_TASKS, DEPARTMENTS } from '../constants';
import { MoreHorizontal, Plus, AlertCircle, DollarSign, User } from 'lucide-react';
import { Modal } from './ui/Modal';
import { Button } from './ui/Button';

interface KanbanBoardProps {
  department: Department;
}

export const KanbanBoard: React.FC<KanbanBoardProps> = ({ department }) => {
  const [tasks, setTasks] = useState<Task[]>(MOCK_TASKS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // New Task State
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskDesc, setNewTaskDesc] = useState('');
  const [newTaskPriority, setNewTaskPriority] = useState<'HIGH' | 'MEDIUM' | 'LOW'>('MEDIUM');
  
  // Filter tasks by department
  const departmentTasks = tasks.filter(t => t.department === department);
  const config = DEPARTMENTS[department] || DEPARTMENTS.agent;

  const onDragStart = (e: React.DragEvent, id: string) => {
    e.dataTransfer.setData("taskId", id);
    e.currentTarget.classList.add('opacity-50');
  };

  const onDragEnd = (e: React.DragEvent) => {
    e.currentTarget.classList.remove('opacity-50');
  };

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const onDrop = (e: React.DragEvent, status: string) => {
    const id = e.dataTransfer.getData("taskId");
    setTasks(prev => prev.map(t => 
      t.id === id ? { ...t, status } : t
    ));
  };

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    const newTask: Task = {
      id: Date.now().toString(),
      title: newTaskTitle,
      description: newTaskDesc,
      priority: newTaskPriority,
      status: config.taskColumns[0].id,
      assignee: 'AM',
      dueDate: new Date().toISOString(),
      department: department
    };
    setTasks([...tasks, newTask]);
    setIsModalOpen(false);
    setNewTaskTitle('');
    setNewTaskDesc('');
    setNewTaskPriority('MEDIUM');
  };

  const getDepartmentColor = () => {
    switch(department) {
      case 'finance': return 'text-blue-600 bg-blue-100 dark:bg-blue-900/30 dark:text-blue-300';
      case 'crewing': return 'text-green-600 bg-green-100 dark:bg-green-900/30 dark:text-green-300';
      case 'hr': return 'text-purple-600 bg-purple-100 dark:bg-purple-900/30 dark:text-purple-300';
      default: return 'text-gray-600 bg-gray-100 dark:bg-white/10 dark:text-gray-300';
    }
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <div>
          <div className="flex items-center space-x-2">
            <config.icon className="w-8 h-8" />
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{config.label} Tasks</h1>
          </div>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Manage {department} workflows and assignments.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className={`flex items-center px-4 py-2 text-white rounded-lg text-sm font-medium hover:opacity-90 transition-opacity shadow-sm
          ${department === 'finance' ? 'bg-blue-600' : 
            department === 'crewing' ? 'bg-green-600' : 
            department === 'hr' ? 'bg-purple-600' : 'bg-black dark:bg-white dark:text-black'}
        `}>
          <Plus className="w-4 h-4 mr-2" />
          New Task
        </button>
      </div>

      <div className="flex-1 overflow-x-auto">
        <div className="flex h-full min-w-[1000px] gap-6 pb-4">
          {config.taskColumns.map(col => (
            <div 
              key={col.id} 
              className="flex-1 flex flex-col min-h-[500px] rounded-xl bg-gray-100/80 dark:bg-white/5 border border-gray-300 dark:border-white/5"
              onDragOver={onDragOver}
              onDrop={(e) => onDrop(e, col.id)}
            >
              <div className={`p-4 flex items-center justify-between border-b border-gray-300 dark:border-white/5 border-t-4 ${
                department === 'finance' ? 'border-t-blue-500' : 
                department === 'crewing' ? 'border-t-green-500' : 
                department === 'hr' ? 'border-t-purple-500' : 'border-t-gray-500'
              } rounded-t-xl`}>
                <div className="flex items-center space-x-2">
                  <h3 className="font-semibold text-sm text-gray-900 dark:text-gray-200">{col.title}</h3>
                  <span className="text-xs text-gray-500 bg-white dark:bg-white/10 px-2 py-0.5 rounded-full border border-gray-300 dark:border-white/5 font-medium">
                    {departmentTasks.filter(t => t.status === col.id).length}
                  </span>
                </div>
                <button className="text-gray-500 hover:text-gray-700 dark:hover:text-white">
                  <MoreHorizontal className="w-4 h-4" />
                </button>
              </div>

              <div className="p-3 space-y-3 flex-1">
                {departmentTasks.filter(t => t.status === col.id).map(task => (
                  <div
                    key={task.id}
                    draggable
                    onDragStart={(e) => onDragStart(e, task.id)}
                    onDragEnd={onDragEnd}
                    className="
                      bg-white dark:bg-[#2C2C2E] 
                      p-4 rounded-lg shadow-sm border border-gray-300 dark:border-white/10
                      cursor-move hover:shadow-md hover:scale-[1.02] 
                      transition-all duration-200 group
                    "
                    style={{ borderLeftWidth: '3px', borderLeftColor: config.hex }}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <span className={`
                        text-[10px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wide
                        ${task.priority === 'HIGH' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' :
                          task.priority === 'MEDIUM' ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' :
                          'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'}
                      `}>
                        {task.priority}
                      </span>
                      <button className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-gray-600">
                        <MoreHorizontal className="w-4 h-4" />
                      </button>
                    </div>
                    
                    <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-1 line-clamp-2">{task.title}</h4>
                    <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-2 mb-3">{task.description}</p>
                    
                    {/* Department Specific Fields */}
                    {task.amount && (
                      <div className="mb-2 flex items-center text-sm font-semibold text-gray-700 dark:text-gray-200">
                        <DollarSign className="w-3 h-3 mr-1 text-gray-400" />
                        {task.amount}
                      </div>
                    )}
                    
                    {task.relatedEntity && (
                      <div className="mb-3 flex items-center">
                        <User className="w-3 h-3 mr-1 text-gray-400" />
                        <span className="text-xs text-gray-600 dark:text-gray-300">
                          {task.relatedEntity}
                        </span>
                      </div>
                    )}

                    {task.vessel && !task.relatedEntity && (
                      <div className="mb-3">
                        <span className="text-xs bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-gray-300 px-2 py-1 rounded">
                          {task.vessel}
                        </span>
                      </div>
                    )}

                    <div className="flex items-center justify-between pt-2 border-t border-gray-200 dark:border-white/5">
                      <div className="flex items-center space-x-2 text-xs text-gray-500">
                        {new Date(task.dueDate) < new Date() && <AlertCircle className="w-3 h-3 text-red-500" />}
                        <span className={new Date(task.dueDate) < new Date() ? 'text-red-500 font-medium' : ''}>
                          {new Date(task.dueDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                        </span>
                      </div>
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ${getDepartmentColor()}`}>
                        {task.assignee}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Create New Task"
      >
        <form onSubmit={handleAddTask} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Task Title</label>
            <input 
              required
              type="text" 
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              className="w-full px-3 py-2 bg-gray-50 dark:bg-black/20 border border-gray-200 dark:border-white/10 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all dark:text-white"
              placeholder="e.g. Update Safety Logs"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Description</label>
            <textarea 
              rows={3}
              value={newTaskDesc}
              onChange={(e) => setNewTaskDesc(e.target.value)}
              className="w-full px-3 py-2 bg-gray-50 dark:bg-black/20 border border-gray-200 dark:border-white/10 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all dark:text-white resize-none"
              placeholder="Add details..."
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Priority</label>
            <div className="flex gap-2">
              {['LOW', 'MEDIUM', 'HIGH'].map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setNewTaskPriority(p as any)}
                  className={`flex-1 py-2 text-xs font-bold rounded-lg border ${
                    newTaskPriority === p 
                    ? p === 'HIGH' ? 'bg-red-100 text-red-700 border-red-500' : p === 'MEDIUM' ? 'bg-amber-100 text-amber-700 border-amber-500' : 'bg-blue-100 text-blue-700 border-blue-500'
                    : 'bg-white dark:bg-white/5 border-gray-200 dark:border-white/10 text-gray-500'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
          <div className="pt-4 flex justify-end gap-3">
            <Button type="button" variant="secondary" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button type="submit">Create Task</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};