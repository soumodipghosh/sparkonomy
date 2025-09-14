import React from 'react';

interface StatusBadgeProps {
  status: 'Paid' | 'Unpaid' | 'Disputed' | 'Partially Paid' | 'Overdue' | 'Invoiced' | 'Draft';
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const getStatusStyles = (status: string) => {
    switch (status) {
      case 'Paid':
        return 'bg-green-100 text-green-700 border-green-200';
      case 'Unpaid':
        return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'Disputed':
        return 'bg-red-100 text-red-700 border-red-200';
      case 'Partially Paid':
        return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'Overdue':
        return 'bg-red-100 text-red-700 border-red-200';
      case 'Invoiced':
        return 'bg-orange-100 text-orange-700 border-orange-200';
      case 'Draft':
        return 'bg-gray-100 text-gray-700 border-gray-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${getStatusStyles(status)}`}
    >
      {status}
    </span>
  );
};