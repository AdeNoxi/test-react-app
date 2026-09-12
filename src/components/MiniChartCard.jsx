import { AreaChart, Area, ResponsiveContainer } from 'recharts';

export default function MiniChartCard({ value, label, color, bgColor, icon, data }) {
  return (
    <div className="bg-(--bg-primary) rounded-2xl shadow-sm border border-(--border-primary) flex-1 flex flex-col overflow-hidden h-full">
      
      <div className="p-6 pb-2 flex justify-between items-start">
        <div>
          <h3 className="text-2xl font-bold text-(--text-primary)">{value}</h3>
          <span className="text-[11px] text-(--text-secondary) mt-1 block">{label}</span>
        </div>
        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${bgColor}`}>
          <i className={`ki-duotone ${icon} text-2xl`} style={{ color: color }}>
            <span className="path1"></span>
            <span className="path2"></span>
            <span className="path3"></span>
            <span className="path4"></span>
          </i>
        </div>
      </div>

      <div className="flex-1 w-full mt-auto min-h-90px">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
            <Area 
              type="monotone" 
              dataKey="value" 
              stroke={color} 
              strokeWidth={3}
              fill={color} 
              fillOpacity={0.15}
              animationDuration={1500}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      
    </div>
  );
}