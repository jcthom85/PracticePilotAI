export enum ViewState {
  DASHBOARD = 'DASHBOARD',
  RECALL = 'RECALL',
  SCHEDULE = 'SCHEDULE',
  ANALYTICS = 'ANALYTICS',
  SETTINGS = 'SETTINGS'
}

export type NotifyFn = (message: string, type?: 'success' | 'error' | 'info') => void;

export interface Patient {
  id: string;
  name: string;
  lastVisit: string; // ISO Date
  status: 'overdue' | 'booked' | 'risk' | 'urgent';
  treatmentType: string;
  insurance: string;
  phone: string;
  email: string;
  aiInsights?: string;
  balance?: number;
  estValue?: number; // New: Estimated production value of needed treatment
}

export interface Task {
  id: string;
  type: 'gap' | 'collection' | 'retention' | 'admin'; // More specific types
  title: string;
  subtitle: string;
  priority: 'high' | 'medium' | 'low';
  revenueImpact?: number; // New: The $ value of doing this task
  insuranceStatus?: 'verified' | 'pending' | 'expired'; // New
  completed: boolean;
}

export interface Metric {
  label: string;
  value: string | number;
  trend: 'up' | 'down' | 'neutral';
  trendValue: string;
  icon?: string;
  color?: string;
}

export interface GapMatch {
  patient: Patient;
  matchReason: string;
  confidence: number; // 0-100
}

export interface AppointmentSlot {
  id: string;
  time: string;
  provider: string;
  isOpen: boolean;
  patientName?: string;
  procedure?: string;
  length?: number; // minutes
  gapMatches?: GapMatch[];
  status?: 'confirmed' | 'unconfirmed' | 'arrived' | 'checked-out';
  productionValue: number; // New: The dollar value of this slot
}