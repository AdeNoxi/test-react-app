import { AreaChart, Area, ResponsiveContainer } from 'recharts';

const chartData = [
  { value: 30 }, { value: 30 }, { value: 45 }, { value: 80 }, { value: 40 }, { value: 35 }, { value: 45 }, { value: 55 }
];

const trendsListData = [
  { id: 1, title: "بالا نویسندگان", desc: "محمد ابراهیمی، احمد مرادی", value: "۸۲$+", logo: "src/assets/media/svg/brand-logos/plurk.svg" },
  { id: 2, title: "بالاترین فروش", desc: "پیت شاپ", value: "۸۲$+", logo: "src/assets/media/svg/brand-logos/figma-1.svg" },
  { id: 3, title: "نامزدی برتر", desc: "KT.com", value: "۸۲$+", logo: "src/assets/media/svg/brand-logos/vimeo.svg" },
];

export default function TrendsChartList() {
  return (
    <div className="bg-(--bg-primary) rounded-2xl shadow-sm border border-(--border-primary) flex flex-col h-full overflow-hidden">
      
      {/* Header */}
      <div className="flex items-start justify-between p-6 pb-4">
        <div>
          <h2 className="text-lg font-bold text-(--text-primary)">روندها</h2>
          <span className="text-xs text-(--text-secondary) mt-1 block">آخرین روندها</span>
        </div>
        <button className="w-8 h-8 rounded-lg bg-(--bg-secondary) hover:text-(--accent) flex items-center justify-center text-(--text-secondary) transition-colors cursor-pointer shrink-0">
          <i className="ki-duotone ki-category text-lg">
            <span className="path1"></span>
            <span className="path2"></span>
            <span className="path3"></span>
            <span className="path4"></span>
          </i>
        </button>
      </div>

      {/* Chart Container */}
      <div className="w-full h-32 mb-6">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
            <Area 
              type="monotone" 
              dataKey="value" 
              stroke="var(--info)" 
              strokeWidth={3}
              fill="var(--info)" 
              fillOpacity={0.15} 
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* List */}
      <div className="flex flex-col gap-6 p-6 pt-0">
        {trendsListData.map((item) => (
          <div key={item.id} className="flex items-center justify-between">
            
            {/* Logo & Info */}
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-full flex items-center justify-center shrink-0 bg-(--bg-secondary) p-2.5">
                <img src={item.logo} alt={item.title} className="w-full h-full object-contain" />
              </div>
              <div>
                <div className="font-bold text-sm text-(--text-primary) hover:text-(--accent) transition-colors cursor-pointer">{item.title}</div>
                <div className="text-xs text-(--text-secondary) mt-1">{item.desc}</div>
              </div>
            </div>

            {/* Value Badge */}
            <div className="bg-(--bg-secondary) text-(--text-secondary) font-bold text-xs py-1.5 px-3 rounded-md shrink-0">
              {item.value}
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}