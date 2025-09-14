import React from 'react';
import type { ChartData } from '../types';

interface IncomeChartProps {
  data: ChartData[];
}

export const IncomeChart: React.FC<IncomeChartProps> = ({ data }) => {
  const maxIncome = Math.max(...data.map(d => d.income));
  const maxGrowth = Math.max(...data.map(d => Math.abs(d.growth)));
  const chartHeight = 140; // px, same as your original bar height

  return (
    <div className="px-4 mb-6">
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-medium text-gray-700">Income Trend</h3>
          <div className="text-right text-xs text-green-600 font-medium">100%</div>
        </div>
        <p className="text-sm text-gray-500 mb-6">
          Your monthly income and growth for the last 6 months.
        </p>

        <div className="relative flex items-end">
          {/* Income Y-axis labels */}
          <div className="flex flex-col justify-between h-40 text-xs text-gray-400 mr-2">
            {[maxIncome, (maxIncome * 3) / 4, maxIncome / 2, maxIncome / 4, 0].map((val, i) => (
              <span key={i}>${Math.round(val / 1000)}k</span>
            ))}
          </div>

          {/* Chart container */}
          <div className="flex-1 relative">
            <div className="flex items-end h-40">
              {data.map((item) => (
                <div key={item.month} className="flex-1 mx-1">
                  <div
                    className="bg-purple-500 rounded-t-lg transition-all duration-300 hover:bg-purple-600"
                    style={{ height: `${(item.income / maxIncome) * chartHeight}px`, minHeight: '20px' }}
                  ></div>
                </div>
              ))}
            </div>

            {/* Growth line */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none">
              <polyline
                fill="none"
                stroke="#10B981"
                strokeWidth="2"
                points={data
                  .map((item, index) => {
                    const x = (index / (data.length - 1)) * 100;
                    const y = 100 - ((item.growth + maxGrowth) / (maxGrowth * 2)) * 100;
                    return `${x}%,${y}%`;
                  })
                  .join(' ')}
              />
              {data.map((item, index) => {
                const x = (index / (data.length - 1)) * 100;
                const y = 100 - ((item.growth + maxGrowth) / (maxGrowth * 2)) * 100;
                return <circle key={index} cx={`${x}%`} cy={`${y}%`} r="3" fill="#10B981" />;
              })}
            </svg>
          </div>

          {/* Growth Y-axis labels */}
          <div className="flex flex-col justify-between h-40 text-xs text-gray-400 ml-2">
            {[maxGrowth, maxGrowth / 2, 0, -maxGrowth / 2, -maxGrowth].map((val, i) => (
              <span key={i}>{Math.round(val * 100)}%</span>
            ))}
          </div>
        </div>

        {/* X-axis labels */}
        <div className="flex justify-between text-xs text-gray-500 mt-2">
          {data.map((item) => (
            <span key={item.month} className="flex-1 text-center">
              {item.month}
            </span>
          ))}
        </div>

        {/* Legend */}
        <div className="flex items-center gap-4 mt-4 text-xs">
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-purple-500 rounded"></div>
            <span className="text-gray-600">Income</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-1 bg-gray-400 rounded"></div>
            <span className="text-gray-600">Growth</span>
          </div>
        </div>
      </div>
    </div>
  );
};
