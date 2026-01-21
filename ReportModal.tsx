
import React from 'react';
import { X, Download, FileSpreadsheet } from 'lucide-react';
import { Employee, LeaveRecord, Language } from '../types';

interface ReportModalProps {
  t: any;
  employees: Employee[];
  leaves: LeaveRecord[];
  onClose: () => void;
  language: Language;
}

const ReportModal: React.FC<ReportModalProps> = ({ t, employees, leaves, onClose, language }) => {
  const exportToExcel = () => {
    const data = leaves.map(leave => {
      const emp = employees.find(e => e.id === leave.employeeId);
      return {
        [t.name]: emp?.name || 'Unknown',
        [t.jobId || 'Job ID']: emp?.jobId || 'N/A',
        'Date': leave.date,
        'Status': 'Confirmed'
      };
    });

    // Create workbook and sheet using window.XLSX (loaded from CDN)
    // @ts-ignore
    const ws = window.XLSX.utils.json_to_sheet(data);
    // @ts-ignore
    const wb = window.XLSX.utils.book_new();
    // @ts-ignore
    window.XLSX.utils.book_append_sheet(wb, ws, "Leaves");
    // @ts-ignore
    window.XLSX.writeFile(wb, `leaves_report_${new Date().toISOString().split('T')[0]}.xlsx`);
  };

  const sortedLeaves = [...leaves].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-md p-4">
      <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl w-full max-w-4xl h-[80vh] flex flex-col overflow-hidden animate-in slide-in-from-bottom-8 duration-300">
        <div className="p-6 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center bg-gray-50/50 dark:bg-gray-900/50">
          <div className="flex items-center gap-3">
            <FileSpreadsheet className="text-blue-600" />
            <h2 className="text-2xl font-bold">{t.reports}</h2>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"><X size={24} /></button>
        </div>

        <div className="flex-1 overflow-auto p-6">
          {leaves.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-gray-400 gap-4">
              <Download size={64} className="opacity-20 animate-bounce" />
              <p className="text-xl font-medium">{t.noLeaves}</p>
            </div>
          ) : (
            <table className="w-full text-left rtl:text-right border-collapse">
              <thead className="sticky top-0 bg-white dark:bg-gray-800 shadow-sm">
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <th className="py-4 px-4 font-bold text-gray-600 dark:text-gray-400 uppercase text-xs">{t.name}</th>
                  <th className="py-4 px-4 font-bold text-gray-600 dark:text-gray-400 uppercase text-xs">Date</th>
                  <th className="py-4 px-4 font-bold text-gray-600 dark:text-gray-400 uppercase text-xs">{t.jobId?.split('(')[0].trim() || 'Job ID'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-700/50">
                {sortedLeaves.map((leave) => {
                  const emp = employees.find(e => e.id === leave.employeeId);
                  return (
                    <tr key={leave.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors">
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: emp?.color }} />
                          <span className="font-medium">{emp?.name}</span>
                        </div>
                      </td>
                      <td className="py-4 px-4 font-mono text-sm">{leave.date}</td>
                      <td className="py-4 px-4 text-gray-500 font-mono text-xs">{emp?.jobId || '---'}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>

        <div className="p-6 border-t border-gray-100 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-900/50 flex justify-end gap-3">
          <button 
            onClick={exportToExcel}
            disabled={leaves.length === 0}
            className="flex items-center gap-2 px-6 py-3 bg-green-600 hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold rounded-xl shadow-lg shadow-green-200 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
          >
            <Download size={18} />
            {t.exportExcel}
          </button>
          <button 
            onClick={onClose}
            className="px-6 py-3 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-200 font-bold rounded-xl transition-all"
          >
            {t.close}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReportModal;
