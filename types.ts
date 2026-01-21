
export interface Employee {
  id: string;
  name: string;
  jobId?: string;
  entitlement: number;
  color: string;
}

export interface LeaveRecord {
  id: string;
  employeeId: string;
  date: string; // ISO string YYYY-MM-DD
}

export type Language = 'en' | 'ar';

export interface AppState {
  employees: Employee[];
  leaves: LeaveRecord[];
  language: Language;
}
