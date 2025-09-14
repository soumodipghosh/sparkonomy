export interface Invoice {
  id: string;
  clientName: string;
  amount: number;
  dueDate: string;
  status: 'Paid' | 'Unpaid' | 'Disputed' | 'Partially Paid' | 'Overdue' | 'Invoiced' | 'Draft';
  hasNotification?: boolean;
}

export interface EarningsData {
  totalEarnings: number;
  paymentAwaited: number;
  paymentOverdue: number;
}

export interface ChartData {
  month: string;
  income: number;
  growth: number;
}

export type TimePeriod = '1Month' | '3Months' | '1Year';