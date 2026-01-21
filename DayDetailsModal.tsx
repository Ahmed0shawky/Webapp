
import React from 'react';
import { X, Trash2, CalendarDays } from 'lucide-react';
import { Employee, LeaveRecord } from '../types';

interface DayDetailsModalProps {
  t: any;
  date: string;
  employees: Employee[];
  leaves: LeaveRecord[];
  onClose: () => void;
  onRemoveLeave: (leaveId: string) => void;
}

const DayDetailsModal: React.FC<DayDetailsModalProps> = ({ t, date, employees, leaves, onClose, onRemoveLeave }) => {
  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center bg-gray-900/60 backdrop-blur-md p-4" onClick={onClose}>
      <div 
        className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden animate-in zoom-in slide-in-from-bottom-8 duration-300" 
        onClick={e => e.stopPropagation()}
      >
        <div className="p-8 border-b border-gray-50 flex justify-between items-center bg-green-50/30">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-green-600 flex items-center justify-center text-white shadow-xl shadow-green-100">
               <CalendarDays size={28} />
            </div>
            <div>
              <h2 className="text-2xl font-black text-gray-800 tracking-tight">{t.dayDetails}</h2>
              <p className="text-xs font-bold text-green-600 uppercase tracking-widest">{date}</p>
            </div>
          </div>
          <button onClick={onClose} className="w-12 h-12 flex items-center justify-center rounded-2xl hover:bg-red-50 text-gray-300 hover:text-red-500 transition-all"><X size={24} /></button>
        </div>

        <div className="p-8 space-y-4 max-h-[60vh] overflow-y-auto">
          <h3 className="text-[11px] font-black text-gray-400 uppercase tracking-widest mb-4">{t.assignedEmployees}</h3>
          {leaves.map(leave => {
            const emp = employees.find(e => e.id === leave.employeeId);
            return (
              <div key={leave.id} className="group flex items-center justify-between p-5 rounded-2xl border border-gray-100 bg-white hover:border-blue-200 hover:shadow-xl transition-all">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-white font-black text-lg shadow-md transition-transform transform group-hover:scale-110" style={{ backgroundColor: emp?.color }}>
                    {emp?.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="font-black text-gray-800 uppercase tracking-tight">{emp?.name}</p>
                    <p className="text-[10px] font-bold text-gray-400 tracking-wider">ID: {emp?.jobId || 'N/A'}</p>
                  </div>
                </div>
                <button 
                  onClick={() => onRemoveLeave(leave.id)}
                  className="w-10 h-10 flex items-center justify-center rounded-xl bg-gray-50 text-gray-300 hover:bg-red-50 hover:text-red-600 transition-all transform hover:rotate-12"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            );
          })}
        </div>

        <div className="p-8 bg-gray-50/50 flex justify-end">
          <button 
            onClick={onClose}
            className="px-10 py-4 bg-gray-800 hover:bg-black text-white font-black rounded-2xl shadow-xl transform hover:-translate-y-1 active:scale-95 transition-all uppercase tracking-widest text-xs"
          >
            {t.close}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DayDetailsModal;
