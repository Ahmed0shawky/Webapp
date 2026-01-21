
import React, { useState, useMemo, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Plus, Calendar as CalendarIcon } from 'lucide-react';
import { Employee, LeaveRecord, Language } from '../types';

interface CalendarProps {
  employees: Employee[];
  leaves: LeaveRecord[];
  t: any;
  language: Language;
  onAddLeave: (empId: string, date: string) => void;
  onRemoveLeave: (leaveId: string) => void;
  onMoveLeave: (leaveId: string, newDate: string) => void;
  onDayClick: (date: string) => void;
}

interface DayCellProps {
  day: number;
  dateStr: string;
  dayLeaves: LeaveRecord[];
  isToday: boolean;
  employees: Employee[];
  t: any;
  onDayClick: (date: string) => void;
  onAddLeave: (empId: string, date: string) => void;
  onMoveLeave: (leaveId: string, newDate: string) => void;
  isModalOpen: boolean;
  onToggleModal: (date: string | null) => void;
}

// Optimized DayCell with targeted props to prevent unnecessary re-renders
const DayCell = React.memo(({ 
  day, 
  dateStr, 
  dayLeaves, 
  isToday, 
  employees, 
  t, 
  onDayClick, 
  onAddLeave, 
  onMoveLeave,
  isModalOpen,
  onToggleModal
}: DayCellProps) => {
  const hasLeaves = dayLeaves.length > 0;

  const handleDragStart = useCallback((e: React.DragEvent, leaveId: string) => {
    e.dataTransfer.setData('leaveId', leaveId);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    const leaveId = e.dataTransfer.getData('leaveId');
    if (leaveId) onMoveLeave(leaveId, dateStr);
  }, [onMoveLeave, dateStr]);

  const handleAddBtnClick = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleModal(dateStr);
  }, [onToggleModal, dateStr]);

  const handleCloseModal = useCallback(() => {
    onToggleModal(null);
  }, [onToggleModal]);

  return (
    <div 
      onDragOver={(e) => e.preventDefault()}
      onDrop={handleDrop}
      onClick={() => hasLeaves && onDayClick(dateStr)}
      className={`min-h-[120px] p-3 border-b border-r border-gray-100 transition-all relative group cursor-pointer
        ${hasLeaves 
          ? 'bg-green-50/80 border-2 border-green-500 shadow-[inset_0_0_10px_rgba(34,197,94,0.1)]' 
          : 'hover:bg-blue-50/40'}
      `}
      style={{ contain: 'layout' }}
    >
      <div className="flex justify-between items-start mb-3">
        <span className={`text-sm font-black transition-all ${isToday ? 'w-8 h-8 flex items-center justify-center bg-blue-600 text-white rounded-xl shadow-lg shadow-blue-200' : 'text-gray-700'}`}>
          {day}
        </span>
        <button 
          onClick={handleAddBtnClick}
          className="w-8 h-8 flex items-center justify-center rounded-xl bg-white border border-gray-100 text-gray-400 opacity-0 group-hover:opacity-100 hover:text-blue-600 hover:border-blue-200 hover:shadow-md transition-all"
        >
          <Plus size={16} />
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5 overflow-hidden">
        {dayLeaves.map((leave) => {
          const emp = employees.find((e) => e.id === leave.employeeId);
          return (
            <div 
              key={leave.id}
              draggable
              onDragStart={(e) => handleDragStart(e, leave.id)}
              className="px-2 py-1 rounded-lg text-[9px] text-white font-black flex items-center gap-1 shadow-sm transform transition-transform hover:scale-110 active:scale-95 cursor-move"
              style={{ backgroundColor: emp?.color || '#999' }}
            >
              <span className="truncate max-w-[60px] uppercase">{emp?.name}</span>
            </div>
          );
        })}
      </div>

      {isModalOpen && (
        <div 
          className="absolute inset-0 z-20 bg-white p-3 flex flex-col shadow-2xl rounded-2xl m-1 border border-blue-100 animate-in fade-in zoom-in duration-200"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex justify-between items-center mb-3">
            <span className="text-[10px] font-black text-blue-600 uppercase tracking-tighter">{t.addLeave}</span>
            <button onClick={handleCloseModal} className="text-gray-300 hover:text-red-500 transition-colors"><Plus size={14} className="rotate-45" /></button>
          </div>
          <div className="overflow-y-auto space-y-1 pr-1 custom-scrollbar">
            {employees.map((emp) => {
              const hasAlready = dayLeaves.some((l) => l.employeeId === emp.id);
              return (
                <button
                  key={emp.id}
                  disabled={hasAlready}
                  onClick={() => {
                    onAddLeave(emp.id, dateStr);
                    handleCloseModal();
                  }}
                  className={`w-full text-left rtl:text-right px-3 py-2 rounded-xl text-[10px] font-bold transition-all ${hasAlready ? 'opacity-40 cursor-not-allowed bg-gray-50' : 'hover:bg-blue-50 text-gray-700 hover:text-blue-700'}`}
                >
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full shadow-sm" style={{ backgroundColor: emp.color }} />
                    <span className="truncate flex-1 uppercase">{emp.name}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
});

const Calendar: React.FC<CalendarProps> = ({ employees, leaves, t, language, onAddLeave, onRemoveLeave, onMoveLeave, onDayClick }) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [activeAddModalDate, setActiveAddModalDate] = useState<string | null>(null);
  const [navDirection, setNavDirection] = useState<'prev' | 'next' | null>(null);

  // Memoize month information to prevent recalculation on every render
  const monthInfo = useMemo(() => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const daysInMonthCount = new Date(year, month + 1, 0).getDate();
    const firstDayIdx = new Date(year, month, 1).getDay();
    
    const days: (number | null)[] = [];
    for (let i = 0; i < firstDayIdx; i++) days.push(null);
    for (let i = 1; i <= daysInMonthCount; i++) days.push(i);
    
    return { year, month, days };
  }, [currentDate]);

  // Pre-group leaves by date to optimize O(N) lookup instead of O(N*M)
  const leavesByDate = useMemo(() => {
    const map: Record<string, LeaveRecord[]> = {};
    leaves.forEach(l => {
      if (!map[l.date]) map[l.date] = [];
      map[l.date].push(l);
    });
    return map;
  }, [leaves]);

  const changeMonth = useCallback((offset: number) => {
    setNavDirection(offset > 0 ? 'next' : 'prev');
    setTimeout(() => {
      setCurrentDate(prev => new Date(prev.getFullYear(), prev.getMonth() + offset, 1));
      setNavDirection(null);
    }, 200);
  }, []);

  const todayStr = useMemo(() => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  }, []);

  const handleToggleModal = useCallback((date: string | null) => {
    setActiveAddModalDate(date);
  }, []);

  return (
    <div className="bg-white rounded-3xl shadow-xl border border-gray-100 flex flex-col h-full overflow-hidden">
      <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-white relative z-10">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-200">
            <CalendarIcon size={24} />
          </div>
          <div>
            <h2 className="text-2xl font-black text-gray-800">
              {t.months[monthInfo.month]} {monthInfo.year}
            </h2>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{monthInfo.month + 1} / {monthInfo.year}</p>
          </div>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => changeMonth(-1)}
            className="w-10 h-10 flex items-center justify-center rounded-xl bg-gray-50 text-gray-400 hover:bg-blue-600 hover:text-white transition-all transform hover:scale-110 shadow-sm"
          >
            {language === 'ar' ? <ChevronRight size={24} /> : <ChevronLeft size={24} />}
          </button>
          <button 
            onClick={() => changeMonth(1)}
            className="w-10 h-10 flex items-center justify-center rounded-xl bg-gray-50 text-gray-400 hover:bg-blue-600 hover:text-white transition-all transform hover:scale-110 shadow-sm"
          >
            {language === 'ar' ? <ChevronLeft size={24} /> : <ChevronRight size={24} />}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 border-b border-gray-50 bg-gray-50/50">
        {t.days.map((day: string) => (
          <div key={day} className="p-4 text-center text-[10px] font-black text-gray-400 uppercase tracking-widest">
            {day}
          </div>
        ))}
      </div>

      <div className={`grid grid-cols-7 flex-1 transition-all duration-300 ${navDirection === 'next' ? '-translate-x-2 opacity-0' : navDirection === 'prev' ? 'translate-x-2 opacity-0' : 'translate-x-0 opacity-100'}`}>
        {monthInfo.days.map((day, idx) => {
          if (day === null) return <div key={`empty-${idx}`} className="border-b border-r border-gray-50 bg-gray-50/20" />;

          const dateStr = `${monthInfo.year}-${String(monthInfo.month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
          const dayLeaves = leavesByDate[dateStr] || [];
          const isToday = dateStr === todayStr;

          return (
            <DayCell 
              key={`${dateStr}-${idx}`}
              day={day}
              dateStr={dateStr}
              dayLeaves={dayLeaves}
              isToday={isToday}
              employees={employees}
              t={t}
              onDayClick={onDayClick}
              onAddLeave={onAddLeave}
              onMoveLeave={onMoveLeave}
              isModalOpen={activeAddModalDate === dateStr}
              onToggleModal={handleToggleModal}
            />
          );
        })}
      </div>
    </div>
  );
};

export default Calendar;
