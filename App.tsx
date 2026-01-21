
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Employee, LeaveRecord, Language } from './types';
import { TRANSLATIONS, MAX_EMPLOYEES, EMPLOYEE_COLORS } from './constants';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import Sidebar from './components/Sidebar';
import Calendar from './components/Calendar';
import ReportModal from './components/ReportModal';
import AddEmployeeModal from './components/AddEmployeeModal';
import DayDetailsModal from './components/DayDetailsModal';

const App: React.FC = () => {
  const loadState = <T,>(key: string, defaultValue: T): T => {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : defaultValue;
  };

  const [employees, setEmployees] = useState<Employee[]>(() => loadState('employees', []));
  const [leaves, setLeaves] = useState<LeaveRecord[]>(() => loadState('leaves', []));
  const [language, setLanguage] = useState<Language>(() => loadState('language', 'ar'));

  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
  const [isAddEmployeeOpen, setIsAddEmployeeOpen] = useState(false);
  const [isReportsOpen, setIsReportsOpen] = useState(false);
  const [selectedDayDetails, setSelectedDayDetails] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem('employees', JSON.stringify(employees));
    localStorage.setItem('leaves', JSON.stringify(leaves));
    localStorage.setItem('language', JSON.stringify(language));
  }, [employees, leaves, language]);

  const toggleLanguage = useCallback(() => {
    setLanguage(prev => prev === 'en' ? 'ar' : 'en');
  }, []);

  const saveEmployee = useCallback((name: string, entitlement: number, jobId?: string) => {
    setEmployees(prev => {
      if (editingEmployee) {
        return prev.map(emp => 
          emp.id === editingEmployee.id ? { ...emp, name, entitlement, jobId } : emp
        );
      } else {
        if (prev.length >= MAX_EMPLOYEES) {
          alert(TRANSLATIONS[language].errorMaxEmployees);
          return prev;
        }
        return [...prev, {
          id: crypto.randomUUID(),
          name,
          entitlement,
          jobId,
          color: EMPLOYEE_COLORS[prev.length]
        }];
      }
    });
    setEditingEmployee(null);
    setIsAddEmployeeOpen(false);
  }, [editingEmployee, language]);

  const addLeave = useCallback((employeeId: string, date: string) => {
    setLeaves(prev => {
      const employee = employees.find(e => e.id === employeeId);
      if (!employee) return prev;

      const taken = prev.filter(l => l.employeeId === employeeId).length;
      if (taken >= employee.entitlement) {
        alert(TRANSLATIONS[language].errorNoBalance);
        return prev;
      }

      return [...prev, { id: crypto.randomUUID(), employeeId, date }];
    });
  }, [employees, language]);

  const moveLeave = useCallback((leaveId: string, newDate: string) => {
    setLeaves(prev => prev.map(l => l.id === leaveId ? { ...l, date: newDate } : l));
  }, []);

  const removeLeave = useCallback((leaveId: string) => {
    setLeaves(prev => prev.filter(l => l.id !== leaveId));
  }, []);

  const handleEditClick = useCallback((emp: Employee) => {
    setEditingEmployee(emp);
    setIsAddEmployeeOpen(true);
  }, []);

  const t = useMemo(() => TRANSLATIONS[language], [language]);

  return (
    <div className={`bg-gray-50 text-gray-900 min-h-screen flex flex-col transition-colors duration-300 ${language === 'ar' ? 'rtl font-["Noto_Sans_Arabic"]' : 'ltr font-["Inter"]'}`}>
      <Header 
        t={t} 
        language={language} 
        toggleLanguage={toggleLanguage} 
        openReports={() => setIsReportsOpen(true)}
      />
      
      <div className="flex-1 flex flex-col pt-16">
        <Dashboard 
          employees={employees} 
          leaves={leaves} 
          t={t} 
          language={language}
        />

        <div className="flex flex-1 overflow-hidden">
          <Sidebar 
            employees={employees} 
            leaves={leaves} 
            t={t} 
            onAddClick={() => { setEditingEmployee(null); setIsAddEmployeeOpen(true); }}
            onEditClick={handleEditClick}
          />
          
          <main className="flex-1 p-4 overflow-auto">
            <Calendar 
              employees={employees} 
              leaves={leaves} 
              t={t} 
              language={language}
              onAddLeave={addLeave}
              onRemoveLeave={removeLeave}
              onMoveLeave={moveLeave}
              onDayClick={(date) => setSelectedDayDetails(date)}
            />
          </main>
        </div>
      </div>

      {isAddEmployeeOpen && (
        <AddEmployeeModal 
          t={t} 
          onSubmit={saveEmployee} 
          onClose={() => { setIsAddEmployeeOpen(false); setEditingEmployee(null); }} 
          initialData={editingEmployee || undefined}
        />
      )}

      {isReportsOpen && (
        <ReportModal 
          t={t} 
          employees={employees} 
          leaves={leaves} 
          onClose={() => setIsReportsOpen(false)}
          language={language}
        />
      )}

      {selectedDayDetails && (
        <DayDetailsModal
          t={t}
          date={selectedDayDetails}
          employees={employees}
          leaves={leaves.filter(l => l.date === selectedDayDetails)}
          onClose={() => setSelectedDayDetails(null)}
          onRemoveLeave={removeLeave}
        />
      )}
    </div>
  );
};

export default App;
