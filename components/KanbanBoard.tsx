import React, { useState } from 'react';
import { Task, Department } from '../types';
import { MOCK_TASKS, DEPARTMENTS } from '../constants';
import { Plus, User, Calendar } from 'lucide-react';
import { Modal } from './ui/Modal';

interface KanbanBoardProps {
  department: Department;
}

export const KanbanBoard: React.FC<KanbanBoardProps> = ({ department }) => {
  const [tasks, setTasks] = useState<Task[]>(MOCK_TASKS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const config = DEPARTMENTS[department] || DEPARTMENTS.agent;

  // Drag and Drop State
  const [draggedTaskId, setDraggedTaskId] = useState<string | null>(null);

  const handleDragStart = (e: React.DragEvent, taskId: string) => {
    setDraggedTaskId(taskId);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault(); // Necessary to allow dropping
  };

  const handleDrop = (e: React.DragEvent, targetStatus: string) => {
    e.preventDefault();
    
    if (!draggedTaskId) return;

    setTasks(prevTasks => 
      prevTasks.map(task => 
        task.id === draggedTaskId 
          ? { ...task, status: targetStatus } 
          : task
      )
    );
    setDraggedTaskId(null);
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'HIGH': return 'bg-red-500';
      case 'MEDIUM': return 'bg-yellow-500';
      case 'LOW': return 'bg-blue-500';
      default: return 'bg-slate-500';
    }
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex justify-between items-center mb-6 pb-4 border-b border-slate-800">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            {config.label}
            <span className="text-slate-500 font-normal text-lg">Workflows</span>
          </h1>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center px-4 py-2 bg-brand text-white rounded-lg font-medium text-sm hover:bg-brand-dark transition-colors shadow-lg shadow-brand/20"
        >
          <Plus className="w-4 h-4 mr-2" />
          Create Ticket
        </button>
      </div>

      <div className="flex-1 overflow-x-auto pb-4">
        <div className="flex h-full min-w-[1000px] gap-6">
          {config.taskColumns.map(col => {
            const colTasks = tasks.filter(t => t.department === department && t.status === col.id);
            
            return (
              <div 
                key={col.id} 
                className="flex-1 flex flex-col min-h-[500px] w-80 bg-slate-900/50 rounded-xl border border-slate-800/50 backdrop-blur-sm"
                onDragOver={handleDragOver}
                onDrop={(e) => handleDrop(e, col.id)}
              >
                {/* Column Header */}
                <div className="p-4 flex items-center justify-between border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-slate-300 text-sm tracking-wide">{col.title}</h3>
                    <span className="bg-slate-800 text-slate-400 text-xs px-2 py-0.5 rounded-full font-mono">
                      {colTasks.length}
                    </span>
                  </div>
                </div>

                {/* Drop Zone / Task List */}
                <div className="p-3 space-y-3 flex-1 overflow-y-auto">
                  {colTasks.map(task => (
                    <div
                      key={task.id}
                      draggable
                      onDragStart={(e) => handleDragStart(e, task.id)}
                      className="
                        bg-slate-800 
                        p-4 rounded-lg border border-slate-700
                        hover:border-brand/50 hover:shadow-lg hover:-translate-y-1
                        cursor-grab active:cursor-grabbing
                        transition-all duration-200 group
                      "
                    >
                      <div className="flex justify-between items-start mb-2">
                        <div className={`h-1.5 w-8 rounded-full ${getPriorityColor(task.priority)}`} />
                        <span className="font-mono text-[10px] text-slate-500">#{task.id}</span>
                      </div>
                      
                      <h4 className="text-sm font-medium text-slate-200 mb-3 leading-snug group-hover:text-white">
                        {task.title}
                      </h4>
                      
                      <div className="flex items-center justify-between pt-3 border-t border-slate-700/50">
                        <div className="flex items-center gap-2 text-xs text-slate-400">
                          <div className="w-5 h-5 rounded-full bg-slate-700 flex items-center justify-center text-[10px] text-white font-bold">
                            {task.assignee}
                          </div>
                        </div>
                        <div className="flex items-center gap-1 text-[10px] text-slate-500 font-mono">
                          <Calendar className="w-3 h-3" />
                          {new Date(task.dueDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                        </div>
                      </div>
                    </div>
                  ))}
                  {colTasks.length === 0 && (
                    <div className="h-24 border-2 border-dashed border-slate-800 rounded-lg flex items-center justify-center text-slate-600 text-xs">
                      Drop tasks here
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Create Ticket"
      >
        <div className="text-slate-300">Feature not implemented in preview.</div>
      </Modal>
    </div>
  );
};