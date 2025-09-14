import type { Invoice, EarningsData, ChartData } from '../types';

export const mockInvoices: Invoice[] = [
  {
    id: '1',
    clientName: 'Acme Corporation',
    amount: 125000,
    dueDate: '2024-06-15',
    status: 'Unpaid'
  },
  {
    id: '2',
    clientName: 'Tech Solutions Inc',
    amount: 125000,
    dueDate: '2024-06-15',
    status: 'Disputed'
  },
  {
    id: '3',
    clientName: 'Digital Agency LLC',
    amount: 125000,
    dueDate: '2024-06-15',
    status: 'Paid'
  },
  {
    id: '4',
    clientName: 'StartupXYZ',
    amount: 125000,
    dueDate: '2024-06-15',
    status: 'Paid'
  },
  {
    id: '5',
    clientName: 'Global Enterprises',
    amount: 125000,
    dueDate: '2024-06-15',
    status: 'Partially Paid'
  },
  {
    id: '6',
    clientName: 'Innovation Labs',
    amount: 125000,
    dueDate: '2024-06-15',
    status: 'Paid'
  },
  {
    id: '7',
    clientName: 'Creative Studio',
    amount: 125000,
    dueDate: '2024-06-15',
    status: 'Overdue',
    hasNotification: true
  },
  {
    id: '8',
    clientName: 'Marketing Pro',
    amount: 125000,
    dueDate: '2024-06-15',
    status: 'Invoiced',
    hasNotification: true
  },
  {
    id: '9',
    clientName: 'Consulting Group',
    amount: 125000,
    dueDate: '2024-06-15',
    status: 'Draft'
  },
  {
    id: '10',
    clientName: 'E-commerce Plus',
    amount: 125000,
    dueDate: '2024-05-15',
    status: 'Paid'
  }
];

export const mockEarningsData: EarningsData = {
  totalEarnings: 125000,
  paymentAwaited: 25000,
  paymentOverdue: 25000
};

export const mockChartData: ChartData[] = [
  { month: 'Jan', income: 2000, growth: -20 },
  { month: 'Feb', income: 4000, growth: 10 },
  { month: 'Mar', income: 3500, growth: -5 },
  { month: 'Apr', income: 7000, growth: 60 },
  { month: 'May', income: 5500, growth: 20 },
  { month: 'Jun', income: 8000, growth: 80 }
];