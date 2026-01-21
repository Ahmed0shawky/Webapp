
import React from 'react';
import { UserPlus, UserPen } from 'lucide-react';
import { Employee, LeaveRecord } from '../types';

interface SidebarProps {
  employees: Employee[];
  leaves: LeaveRecord[];
  t: any;
  onAddClick: () => void;
  onEditClick: (emp: Employee) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ employees, leaves, t, onAddClick, onEditClick }) => {
  return (
    <aside className="w-72 flex flex-col border-r rtl:border-r-0 rtl:border-l border-gray-200 bg-white shadow-sm transition-all duration-300">
      <div className="p-5 border-b border-gray-100 flex items-center justify-between bg-gray-50/30">
        <h2 className="font-extrabold text-gray-800 text-lg">{t.employeeNames}</h2>
        <span className="text-xs font-black px-3 py-1 bg-white border border-gray-200 rounded-full shadow-sm text-blue-600">{employees.length}/7</span>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-3">
        {employees.map(emp => {
          const empLeaves = leaves.filter(l => l.employeeId === emp.id).length;
          const percentage = (empLeaves / emp.entitlement) * 100;
          
          return (
            <div 
              key={emp.id} 
              className="p-4 rounded-2xl border border-gray-100 bg-white hover:border-blue-200 hover:shadow-lg transition-all group relative overflow-hidden"
            >
              <div 
                className="absolute top-0 left-0 bottom-0 w-1 group-hover:w-1.5 transition-all"
                style={{ backgroundColor: emp.color }}
              />
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-xs shadow-md transition-transform group-hover:scale-110" style={{ backgroundColor: emp.color }}>
                    {emp.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="font-bold text-sm text-gray-800 truncate max-w-[120px]">{emp.name}</p>
                    {emp.jobId && <p className="text-[10px] text-gray-400 font-medium tracking-wider">ID: {emp.jobId}</p>}
                  </div>
                </div>
                <button 
                  onClick={() => onEditClick(emp)}
                  className="p-1.5 rounded-lg text-gray-300 hover:text-blue-600 hover:bg-blue-50 opacity-0 group-hover:opacity-100 transition-all"
                  title={t.edit}
                >
                  <UserPen size={14} />
                </button>
              </div>
              
              <div className="flex justify-between items-center text-[10px] text-gray-500 font-bold mb-1.5 uppercase tracking-wide">
                <span>{empLeaves} / {emp.entitlement} {t.takenLeaves}</span>
                <span style={{ color: emp.color }}>{Math.round(percentage)}%</span>
              </div>
              <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden shadow-inner">
                <div 
                  className="h-full transition-all duration-700 ease-out" 
                  style={{ 
                    width: `${percentage}%`,
                    backgroundColor: emp.color
                  }}
                />
              </div>
            </div>
          );
        })}

        {employees.length < 7 && (
          <button 
            onClick={onAddClick}
            className="w-full mt-4 p-4 border-2 border-dashed border-gray-200 rounded-2xl flex items-center justify-center gap-3 text-gray-400 hover:text-blue-600 hover:border-blue-400 hover:bg-blue-50/30 transition-all group"
          >
            <div className="w-8 h-8 rounded-full bg-gray-100 group-hover:bg-blue-100 flex items-center justify-center transition-colors">
               <UserPlus size={18} />
            </div>
            <span className="text-sm font-bold tracking-tight">{t.addEmployee}</span>
          </button>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;
