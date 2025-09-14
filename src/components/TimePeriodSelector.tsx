import React from 'react';
import { Crown } from 'lucide-react';
import type { TimePeriod } from '../types';

interface TimePeriodSelectorProps {
  selected: TimePeriod;
  onSelect: (period: TimePeriod) => void;
}

export const TimePeriodSelector: React.FC<TimePeriodSelectorProps> = ({
  selected,
  onSelect
}) => {
  const periods: { key: TimePeriod; label: string; isPremium?: boolean }[] = [
    { key: '1Month', label: '1 Month' },
    { key: '3Months', label: '3 Months' },
    { key: '1Year', label: '1 Year', isPremium: true }
  ];

  return (
    <div className="px-4 mb-6">
      <h3 className="text-sm font-medium text-gray-700 mb-3">Time Period</h3>
      <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
        {periods.map((period) => (
          <button
            key={period.key}
            onClick={() => onSelect(period.key)}
            className={`flex items-center gap-1 
              px-3 py-1.5 text-xs sm:px-4 sm:py-2 sm:text-sm 
              rounded-full font-medium transition-colors cursor-pointer
              ${
                selected === period.key
                  ? 'bg-purple-500 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
          >
            {period.label}
            {period.isPremium && (
              <Crown className="w-4 h-4 text-yellow-500" />
            )}
          </button>
        ))}
        <button
          className="px-3 py-1.5 text-xs sm:px-4 sm:py-2 sm:text-sm 
          rounded-full font-medium bg-gray-100 text-gray-600 
          hover:bg-gray-200 transition-colors cursor-pointer"
        >
          📅 Custom
        </button>
      </div>
    </div>
  );
};
