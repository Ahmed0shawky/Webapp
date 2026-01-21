
import React, { useState, useEffect } from 'react';
import { X, UserPlus, UserPen } from 'lucide-react';
import { Employee } from '../types';

interface AddEmployeeModalProps {
  t: any;
  onSubmit: (name: string, entitlement: number, jobId?: string) => void;
  onClose: () => void;
  initialData?: Employee;
}

const AddEmployeeModal: React.FC<AddEmployeeModalProps> = ({ t, onSubmit, onClose, initialData }) => {
  const [name, setName] = useState(initialData?.name || '');
  const [jobId, setJobId] = useState(initialData?.jobId || '');
  const [entitlement, setEntitlement] = useState(initialData?.entitlement || 1);

  useEffect(() => {
    if (initialData) {
      setName(initialData.name);
      setJobId(initialData.jobId || '');
      setEntitlement(initialData.entitlement);
    }
  }, [initialData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onSubmit(name.trim(), entitlement, jobId.trim() || undefined);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-gray-900/60 backdrop-blur-md p-4" onClick={onClose}>
      <div 
        className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in slide-in-from-bottom-4 duration-300" 
        onClick={e => e.stopPropagation()}
      >
        <div className="p-8 border-b border-gray-50 flex justify-between items-center bg-gray-50/30">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-100">
               {initialData ? <UserPen size={24} /> : <UserPlus size={24} />}
            </div>
            <div>
              <h2 className="text-xl font-black text-gray-800 tracking-tight">{initialData ? t.editEmployee : t.addEmployee}</h2>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{initialData ? 'Update Profile' : 'New Registry'}</p>
            </div>
          </div>
          <button onClick={onClose} className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-red-50 text-gray-300 hover:text-red-500 transition-all"><X size={20} /></button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div className="space-y-1.5">
            <label className="block text-[11px] font-black text-gray-400 uppercase tracking-wider">{t.name}</label>
            <input 
              autoFocus
              required
              type="text" 
              value={name}
              onChange={e => setName(e.target.value)}
              className="w-full px-5 py-3.5 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none font-bold text-gray-700 transition-all"
              placeholder="Full Name"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-[11px] font-black text-gray-400 uppercase tracking-wider">{t.jobId}</label>
            <input 
              type="text" 
              value={jobId}
              onChange={e => setJobId(e.target.value)}
              className="w-full px-5 py-3.5 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none font-bold text-gray-700 transition-all"
              placeholder="e.g. EMP12345"
            />
          </div>
          
          <div className="space-y-1.5">
            <label className="block text-[11px] font-black text-gray-400 uppercase tracking-wider">{t.entitlement}</label>
            <select 
              value={entitlement}
              onChange={e => setEntitlement(Number(e.target.value))}
              className="w-full px-5 py-3.5 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none font-bold text-gray-700 appearance-none transition-all"
            >
              {[1, 2, 3, 4, 5].map(v => (
                <option key={v} value={v}>{v} Days</option>
              ))}
            </select>
          </div>

          <div className="flex gap-4 pt-4">
            <button 
              type="submit"
              className="flex-1 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-2xl shadow-xl shadow-blue-200 transition-all transform hover:-translate-y-1 active:scale-95 uppercase tracking-wider text-xs"
            >
              {t.submit}
            </button>
            <button 
              type="button"
              onClick={onClose}
              className="px-8 py-4 bg-gray-100 hover:bg-gray-200 text-gray-600 font-black rounded-2xl transition-all uppercase tracking-wider text-xs"
            >
              {t.cancel}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddEmployeeModal;
