import React from "react";
import type { EarningsData } from "../types";

interface EarningsCardProps {
  data: EarningsData;
}

export const EarningsCard: React.FC<EarningsCardProps> = ({ data }) => {
  // simple currency formatter for dollar amounts
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="px-4 mb-6">
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        {/* Total earnings section */}
        <div className="mb-6">
          <h3 className="text-sm font-medium text-gray-600 mb-2">
            Total Earnings
          </h3>
          <p className="text-3xl font-bold text-blue-600">
            {formatCurrency(data.totalEarnings)}
          </p>
        </div>

        {/* Awaited and overdue payments */}
        <div className="flex justify-between">
          <div>
            <h4 className="text-sm font-medium text-gray-600 mb-1">
              Payment Awaited
            </h4>
            <p className="text-xl font-bold text-green-600">
              {formatCurrency(data.paymentAwaited)}
            </p>
          </div>
          <div className="text-right">
            <h4 className="text-sm font-medium text-gray-600 mb-1">
              Payment Overdue
            </h4>
            <p className="text-xl font-bold text-red-500">
              {formatCurrency(data.paymentOverdue)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
