
import React from 'react';
import { Users, CalendarCheck, CalendarRange, Clock } from 'lucide-react';
import { Employee, LeaveRecord, Language } from '../types';

interface DashboardProps {
  employees: Employee[];
  leaves: LeaveRecord[];
  t: any;
  language: Language;
}

const Dashboard: React.FC<DashboardProps> = ({ employees, leaves, t, language }) => {
  const totalEmployees = employees.length;
  const availableLeaves = employees.reduce((sum, e) => sum + e.entitlement, 0);
  const takenLeaves = leaves.length;
  const remainingLeaves = Math.max(0, availableLeaves - takenLeaves);

  const metrics = [
    { label: t.totalEmployees, value: totalEmployees, icon: Users, color: 'text-blue-600', bg: 'bg-blue-50/50', border: 'border-blue-100', shadow: 'shadow-blue-100' },
    { label: t.availableLeaves, value: availableLeaves, icon: CalendarCheck, color: 'text-emerald-600', bg: 'bg-emerald-50/50', border: 'border-emerald-100', shadow: 'shadow-emerald-100' },
    { label: t.takenLeaves, value: takenLeaves, icon: CalendarRange, color: 'text-amber-600', bg: 'bg-amber-50/50', border: 'border-amber-100', shadow: 'shadow-amber-100' },
    { label: t.remainingLeaves, value: remainingLeaves, icon: Clock, color: 'text-indigo-600', bg: 'bg-indigo-50/50', border: 'border-indigo-100', shadow: 'shadow-indigo-100' },
  ];

  return (
    <div className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {metrics.map((m, idx) => (
        <div key={idx} className={`bg-white p-6 rounded-3xl shadow-sm border ${m.border} flex items-center gap-5 hover:shadow-xl hover:-translate-y-1 transition-all group overflow-hidden relative`}>
          <div className="absolute top-0 right-0 p-2 opacity-[0.03] group-hover:scale-150 group-hover:rotate-12 transition-transform duration-700">
             <m.icon size={120} />
          </div>
          <div className={`w-14 h-14 rounded-2xl ${m.bg} ${m.color} flex items-center justify-center shadow-lg ${m.shadow} transition-all group-hover:scale-110`}>
            <m.icon size={28} />
          </div>
          <div>
            <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mb-1">{m.label}</p>
            <p className="text-3xl font-black text-gray-800 tracking-tighter">{m.value}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Dashboard;
