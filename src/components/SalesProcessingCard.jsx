import React from 'react';
import { BarChart, Bar, ResponsiveContainer, Tooltip, Cell } from 'recharts';

const chartData = [
  { name: 'فروردین', revenue: 40, profit: 30 },
  { name: 'اردیبهشت', revenue: 75, profit: 55 },
  { name: 'خرداد', revenue: 55, profit: 40 },
  { name: 'تیر', revenue: 90, profit: 70 },
  { name: 'مرداد', revenue: 60, profit: 45 },
  { name: 'شهریور', revenue: 45, profit: 35 },
  { name: 'مهر', revenue: 70, profit: 50 },
];

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-(--bg-primary) text-(--text-primary) text-xs py-2 px-3 rounded-lg shadow-md font-bold border border-(--border-primary) flex flex-col gap-2">
        <div className="border-b border-(--border-primary) pb-1 mb-1 opacity-70">
          {payload[0].payload.name}
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
          <span>درآمد: {payload[0].value}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-gray-400"></span>
          <span>سود خالص: {payload[1].value}</span>
        </div>
      </div>
    );
  }
  return null;
};

export default function SalesProcessingCard() {
  return (
    <div className="bg-(--bg-primary) rounded-2xl shadow-sm border border-(--border-primary) overflow-hidden flex flex-col h-full">
      
      {/* Chart Header */}
      <div className="bg-(--accent) p-6 text-white flex flex-col justify-between h-72">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold">پردازش فروش</h2>
          <button className="text-white/80 hover:text-white p-1 transition-colors cursor-pointer">
            <i className="ki-duotone ki-element-plus text-xl">
              <span className="path1"></span>
              <span className="path2"></span>
              <span className="path3"></span>
              <span className="path4"></span>
            </i>
          </button>
        </div>

        {/* Chart */}
        <div className="flex-1 w-full min-h-0">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 10, right: 0, left: 0, bottom: 0 }} barGap={2}>
              <Tooltip cursor={{ fill: 'rgba(255,255,255,0.1)' }} content={<CustomTooltip />} />
              
              {/* میله اول: درآمد (سفید) */}
              <Bar dataKey="revenue" fill="#ffffff" radius={[10, 10, 10, 10]} barSize={6}>
                {chartData.map((entry, index) => (
                  <Cell key={`revenue-${index}`} className="hover:fill-white/80 transition-all duration-300" />
                ))}
              </Bar>

              <Bar dataKey="profit" fill="rgba(255, 255, 255, 0.4)" radius={[10, 10, 10, 10]} barSize={6}>
                {chartData.map((entry, index) => (
                  <Cell key={`profit-${index}`} className="hover:fill-white/20 transition-all duration-300" />
                ))}
              </Bar>

            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Stats */}
      <div className="p-6 grid grid-cols-2 gap-y-6 gap-x-4 text-center">
        <div>
          <span className="text-(--text-secondary) text-xs block mb-1">میانگین فروش</span>
          <span className="text-xl font-bold text-(--text-primary)">$2.3</span>
        </div>
        <div>
          <span className="text-(--text-secondary) text-xs block mb-1">کمیسیون</span>
          <span className="text-xl font-bold text-(--text-primary)">$10.5K</span>
        </div>
        <div>
          <span className="text-(--text-secondary) text-xs block mb-1">درآمد</span>
          <span className="text-xl font-bold text-(--text-primary)">$55K</span>
        </div>
        <div>
          <span className="text-(--text-secondary) text-xs block mb-1">مخارج</span>
          <span className="text-xl font-bold text-(--text-primary)">6.7K</span>
        </div>
      </div>
    </div>
  );
}