import { Metric, Patient, Task, AppointmentSlot } from './types';
import { 
  Users, 
  Calendar, 
  DollarSign, 
  AlertCircle, 
  Star,
  Activity
} from 'lucide-react';

export const MOCK_METRICS: Metric[] = [
  {
    label: "Production Goal",
    value: "$4,200 / $5k",
    trend: "down",
    trendValue: "-$800",
    color: "amber"
  },
  {
    label: "Patients Today",
    value: 14,
    trend: "neutral",
    trendValue: "2 Unconfirmed",
    color: "blue"
  },
  {
    label: "Hygiene Gaps",
    value: 2,
    trend: "down",
    trendValue: "Urgent",
    color: "rose"
  },
  {
    label: "Recall Opportunity",
    value: "$3,400",
    trend: "up",
    trendValue: "Ready to book",
    color: "emerald"
  }
];

export const MOCK_PATIENTS: Patient[] = [
  {
    id: "p3",
    name: "Mike Ross",
    lastVisit: "2022-12-01",
    status: "urgent",
    treatmentType: "Crown Seat (Tooth #14)",
    insurance: "MetLife",
    phone: "555-0144",
    email: "mike.ross@example.com",
    aiInsights: "Has outstanding treatment plan ($1,200). Good candidate for end-of-year benefits email.",
    balance: 0,
    estValue: 1200
  },
  {
    id: "p2",
    name: "Sarah Connors",
    lastVisit: "2023-11-20",
    status: "risk",
    treatmentType: "Periodontal Maint",
    insurance: "Aetna",
    phone: "555-0199",
    email: "sarah.c@example.com",
    aiInsights: "Last two appointments were cancelled last minute. Needs verbal confirmation.",
    balance: 150,
    estValue: 180
  },
  {
    id: "p1",
    name: "Jason Miller",
    lastVisit: "2023-05-12",
    status: "overdue",
    treatmentType: "Prophy (Adult)",
    insurance: "Delta Dental",
    phone: "555-0123",
    email: "jason.m@example.com",
    aiInsights: "Historically responds best to text messages in the afternoon.",
    balance: 0,
    estValue: 110
  },
  {
    id: "p4",
    name: "Emily Blunt",
    lastVisit: "2023-06-15",
    status: "overdue",
    treatmentType: "Prophy (Child)",
    insurance: "Delta Dental",
    phone: "555-0155",
    email: "emily.b@example.com",
    aiInsights: "Parent usually books for both children together.",
    balance: 0,
    estValue: 85
  },
  // Gap Match Candidate
  {
    id: "p5",
    name: "Robert Downey",
    lastVisit: "2023-01-10",
    status: "overdue",
    treatmentType: "Prophy (Adult) + BWX",
    insurance: "Cigna",
    phone: "555-9988",
    email: "rdj@example.com",
    aiInsights: "Works nearby. Often accepts last minute openings.",
    balance: 0,
    estValue: 165
  }
];

export const MOCK_TASKS: Task[] = [
  { 
      id: 't1', 
      type: 'gap', 
      title: 'Fill Hygiene Opening', 
      subtitle: 'Tomorrow @ 10:00 AM', 
      priority: 'high', 
      revenueImpact: 165,
      completed: false 
  },
  { 
      id: 't2', 
      type: 'retention', 
      title: 'Confirm Sarah Connors', 
      subtitle: 'High Risk No-Show', 
      priority: 'high', 
      revenueImpact: 1200, // Protecting the crown prep value
      completed: false 
  },
  { 
      id: 't3', 
      type: 'collection', 
      title: 'Collect Balance: John Doe', 
      subtitle: 'Over 90 days past due', 
      priority: 'medium', 
      revenueImpact: 150,
      completed: false 
  },
  { 
      id: 't4', 
      type: 'admin', 
      title: 'Insurance Verification', 
      subtitle: '3 Patients for Tomorrow', 
      priority: 'medium', 
      insuranceStatus: 'pending',
      completed: false 
  },
];

export const MOCK_SCHEDULE: AppointmentSlot[] = [
  { id: 's1', time: '08:00', provider: 'Dr. Smith', isOpen: false, patientName: 'John Doe', procedure: 'Crown Prep #30', length: 60, status: 'arrived', productionValue: 1150 },
  { id: 's2', time: '09:00', provider: 'Dr. Smith', isOpen: false, patientName: 'Jane Smith', procedure: 'Filling (MO) #04', length: 45, status: 'confirmed', productionValue: 280 },
  { id: 's3', time: '10:00', provider: 'Dr. Smith', isOpen: true, length: 60, gapMatches: [], productionValue: 0 },
  { id: 's4', time: '11:00', provider: 'Dr. Smith', isOpen: false, patientName: 'Bob Vance', procedure: 'Ltd Exam', length: 30, status: 'unconfirmed', productionValue: 85 },
  { id: 's5', time: '08:00', provider: 'Hygiene 1', isOpen: false, patientName: 'Alice Cooper', procedure: 'Prophy Adult', length: 60, status: 'checked-out', productionValue: 110 },
  { id: 's6', time: '09:00', provider: 'Hygiene 1', isOpen: false, patientName: 'Gary Oldman', procedure: 'Perio Maint', length: 60, status: 'confirmed', productionValue: 145 },
  { 
    id: 's7', 
    time: '10:00', 
    provider: 'Hygiene 1', 
    isOpen: true, 
    length: 60,
    productionValue: 0,
    gapMatches: [
        {
            patient: MOCK_PATIENTS[4], // Robert Downey
            matchReason: "Overdue for Prophy ($165), lives 2 miles away.",
            confidence: 95
        },
        {
            patient: MOCK_PATIENTS[3], // Emily Blunt
            matchReason: "Overdue for Prophy ($85), school holiday.",
            confidence: 80
        }
    ]
  },
];

// Replaced simple REVENUE_DATA with comprehensive dataset for switcher
export const ANALYTICS_DATASETS = {
  week: {
    data: [
      { name: 'Mon', revenue: 8400, target: 7000 },
      { name: 'Tue', revenue: 9200, target: 7000 },
      { name: 'Wed', revenue: 7800, target: 7000 },
      { name: 'Thu', revenue: 12400, target: 7000 },
      { name: 'Fri', revenue: 6500, target: 6000 },
    ],
    kpi: {
      production: "$44,300",
      productionTrend: "12.5% vs last week",
      patients: 14,
      utilization: "78%"
    }
  },
  month: {
    data: [
      { name: 'Week 1', revenue: 32500, target: 30000 },
      { name: 'Week 2', revenue: 28900, target: 30000 },
      { name: 'Week 3', revenue: 34200, target: 30000 },
      { name: 'Week 4', revenue: 31800, target: 30000 },
    ],
    kpi: {
      production: "$127,400",
      productionTrend: "4.2% vs prev month",
      patients: 185,
      utilization: "82%"
    }
  },
  year: {
    data: [
      { name: 'Jan', revenue: 125000, target: 120000 },
      { name: 'Feb', revenue: 118000, target: 120000 },
      { name: 'Mar', revenue: 142000, target: 120000 },
      { name: 'Apr', revenue: 135000, target: 120000 },
      { name: 'May', revenue: 128000, target: 120000 },
      { name: 'Jun', revenue: 155000, target: 130000 },
      { name: 'Jul', revenue: 140000, target: 130000 },
      { name: 'Aug', revenue: 138000, target: 130000 },
      { name: 'Sep', revenue: 162000, target: 140000 },
      { name: 'Oct', revenue: 115000, target: 140000 },
    ],
    kpi: {
      production: "$1.36M",
      productionTrend: "8.5% YoY",
      patients: 1450,
      utilization: "76%"
    }
  }
};