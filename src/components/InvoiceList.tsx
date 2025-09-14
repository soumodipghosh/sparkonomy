import React from 'react';
import { Bell, ChevronDown, Edit } from 'lucide-react';
import type { Invoice } from '../types';
import { StatusBadge } from './StatusBadge';

interface InvoiceListProps {
  invoices: Invoice[];
  onUpdateStatus: () => void;
}

export const InvoiceList: React.FC<InvoiceListProps> = ({ invoices, onUpdateStatus }) => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    }).replace(/\//g, '-');
  };

  return (
    <div className="px-4 mb-6">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-4 border-b border-gray-100">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">Your Invoices</h3>
            <ChevronDown className="w-5 h-5 text-gray-400 cursor-pointer" />
          </div>
          
          <div className="mt-3 mb-4">
            <div className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs font-medium inline-block">
              📊 RECURRING REVENUE
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-700">Client Name</span>
            <button
              onClick={onUpdateStatus}
              className="flex items-center gap-1 px-3 py-1.5 bg-purple-500 text-white text-xs font-medium rounded-full hover:bg-purple-600 transition-colors cursor-pointer"
            >
              Update Status
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="divide-y divide-gray-100">
          {invoices.map((invoice) => (
            <div key={invoice.id} className="p-4 hover:bg-gray-50 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-gray-900">{invoice.clientName}</h4>
                    <div className="flex items-center gap-2 cursor-pointer">
                      <StatusBadge status={invoice.status} />
                      {invoice.hasNotification && (
                        <Bell className="w-4 h-4 text-orange-400" />
                      )}
                      {invoice.status === 'Draft' && (
                        <Edit className="w-4 h-4 text-gray-400" />
                      )}
                    </div>
                  </div>
                  
                  <div className="text-sm text-gray-600 mb-1">
                    {formatCurrency(invoice.amount)} Due: {formatDate(invoice.dueDate)}
                  </div>
                  
                  <div className="text-xs text-gray-500">
                    Income Trend
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};