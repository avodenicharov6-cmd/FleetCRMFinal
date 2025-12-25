import React, { useState } from 'react';
import { Card } from './ui/Card';
import { ChevronLeft, ChevronRight, MapPin, Clock, Plus, Calendar as CalendarIcon } from 'lucide-react';
import { MOCK_EVENTS } from '../constants';
import { Button } from './ui/Button';
import { Modal } from './ui/Modal';
import { CalendarEvent } from '../types';

export const CalendarView: React.FC = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [events, setEvents] = useState<CalendarEvent[]>(MOCK_EVENTS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Form State
  const [newEventTitle, setNewEventTitle] = useState('');
  const [newEventDate, setNewEventDate] = useState('');
  const [newEventType, setNewEventType] = useState<'MEETING' | 'CHARTER' | 'MAINTENANCE'>('MEETING');

  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const monthNames = ["January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const getDaysInMonth = (year: number, month: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (year: number, month: number) => {
    return new Date(year, month, 1).getDay();
  };

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const handleAddEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEventTitle || !newEventDate) return;

    const start = new Date(newEventDate);
    const end = new Date(start.getTime() + 60 * 60 * 1000); // Default 1 hour duration

    const newEvent: CalendarEvent = {
      id: Date.now().toString(),
      title: newEventTitle,
      start,
      end,
      type: newEventType,
      location: 'TBD'
    };

    setEvents([...events, newEvent]);
    setIsModalOpen(false);
    setNewEventTitle('');
    setNewEventDate('');
  };

  const renderCalendarGrid = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const numDays = getDaysInMonth(year, month);
    const firstDay = getFirstDayOfMonth(year, month);
    const grid = [];

    // Empty cells for days before start of month
    for (let i = 0; i < firstDay; i++) {
      grid.push(<div key={`empty-${i}`} className="bg-white dark:bg-[#1D1D1F] h-32 p-2 border-r border-b border-gray-100 dark:border-white/5"></div>);
    }

    // Days of the month
    for (let day = 1; day <= numDays; day++) {
      const dateStr = new Date(year, month, day).toDateString();
      const dayEvents = events.filter(e => e.start.toDateString() === dateStr);
      const isToday = new Date().toDateString() === dateStr;

      grid.push(
        <div key={day} className="bg-white dark:bg-[#1D1D1F] h-32 p-2 relative group hover:bg-gray-50 dark:hover:bg-white/5 transition-colors border-r border-b border-gray-100 dark:border-white/5">
          <span className={`text-sm font-medium w-7 h-7 flex items-center justify-center rounded-full ${isToday ? 'bg-blue-600 text-white' : 'text-gray-700 dark:text-gray-300'}`}>
            {day}
          </span>
          <div className="mt-1 space-y-1 overflow-y-auto max-h-[80px]">
            {dayEvents.map(ev => (
              <div key={ev.id} className={`text-xs p-1.5 rounded truncate border-l-2 mb-1 ${
                ev.type === 'CHARTER' ? 'bg-purple-100 text-purple-800 border-purple-500 dark:bg-purple-900/30 dark:text-purple-200' :
                ev.type === 'MAINTENANCE' ? 'bg-amber-100 text-amber-800 border-amber-500 dark:bg-amber-900/30 dark:text-amber-200' :
                'bg-blue-100 text-blue-800 border-blue-500 dark:bg-blue-900/30 dark:text-blue-200'
              }`}>
                {ev.title}
              </div>
            ))}
          </div>
        </div>
      );
    }
    return grid;
  };

  return (
    <div className="h-full flex flex-col space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Schedule</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Vessel movements and crew rotations.</p>
        </div>
        <div className="flex items-center space-x-4">
           <div className="flex items-center bg-white dark:bg-white/5 rounded-lg p-1 border border-gray-200 dark:border-white/10">
             <button onClick={handlePrevMonth} className="p-2 hover:bg-gray-100 dark:hover:bg-white/10 rounded-md transition-colors">
              <ChevronLeft className="w-5 h-5 text-gray-600 dark:text-gray-300" />
             </button>
             <span className="text-sm font-semibold text-gray-900 dark:text-white w-32 text-center select-none">
               {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
             </span>
             <button onClick={handleNextMonth} className="p-2 hover:bg-gray-100 dark:hover:bg-white/10 rounded-md transition-colors">
              <ChevronRight className="w-5 h-5 text-gray-600 dark:text-gray-300" />
             </button>
           </div>
           <Button onClick={() => setIsModalOpen(true)}>
             <Plus className="w-4 h-4 mr-2" />
             Add Event
           </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 flex-1">
        <Card className="lg:col-span-3 flex flex-col" noPadding>
          <div className="grid grid-cols-7 border-b border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/5">
            {days.map(day => (
              <div key={day} className="py-3 text-center text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                {day}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7 bg-gray-100 dark:bg-black/40 flex-1">
             {renderCalendarGrid()}
          </div>
        </Card>

        <div className="lg:col-span-1 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-gray-900 dark:text-white">Upcoming Events</h3>
          </div>
          <div className="space-y-3">
            {events.sort((a,b) => a.start.getTime() - b.start.getTime()).slice(0, 4).map(event => (
              <div key={event.id} className="bg-white dark:bg-white/5 p-4 rounded-xl border border-gray-200 dark:border-white/10 shadow-sm">
                <div className={`text-[10px] font-bold mb-2 uppercase tracking-wide px-2 py-0.5 rounded-full w-fit ${
                   event.type === 'CHARTER' ? 'bg-purple-100 text-purple-700' :
                   event.type === 'MAINTENANCE' ? 'bg-amber-100 text-amber-700' :
                   'bg-blue-100 text-blue-700'
                }`}>
                  {event.type}
                </div>
                <h4 className="font-medium text-gray-900 dark:text-white mb-2">{event.title}</h4>
                <div className="flex items-center text-xs text-gray-500 dark:text-gray-400 space-x-2">
                  <Clock className="w-3 h-3" />
                  <span>
                    {event.start.toLocaleDateString()} {event.start.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                  </span>
                </div>
                {event.location && (
                  <div className="flex items-center text-xs text-gray-500 dark:text-gray-400 space-x-2 mt-1">
                    <MapPin className="w-3 h-3" />
                    <span>{event.location}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Add New Event"
      >
        <form onSubmit={handleAddEvent} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Event Title</label>
            <input 
              required
              type="text" 
              value={newEventTitle}
              onChange={(e) => setNewEventTitle(e.target.value)}
              className="w-full px-3 py-2 bg-gray-50 dark:bg-black/20 border border-gray-200 dark:border-white/10 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all dark:text-white"
              placeholder="e.g. Owner Arrival"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Date</label>
            <input 
              required
              type="datetime-local" 
              value={newEventDate}
              onChange={(e) => setNewEventDate(e.target.value)}
              className="w-full px-3 py-2 bg-gray-50 dark:bg-black/20 border border-gray-200 dark:border-white/10 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all dark:text-white"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Type</label>
            <select 
              value={newEventType}
              onChange={(e) => setNewEventType(e.target.value as any)}
              className="w-full px-3 py-2 bg-gray-50 dark:bg-black/20 border border-gray-200 dark:border-white/10 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all dark:text-white"
            >
              <option value="MEETING">Meeting</option>
              <option value="CHARTER">Charter</option>
              <option value="MAINTENANCE">Maintenance</option>
            </select>
          </div>
          <div className="pt-4 flex justify-end gap-3">
            <Button type="button" variant="secondary" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button type="submit">Create Event</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};