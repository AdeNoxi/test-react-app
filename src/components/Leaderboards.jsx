const trendsData = [
  { id: 1, title: "نویسندگان برتر", desc: "جوادی و جمشیدی", value: "۸۷$+", image: "/src/assets/media/svg/brand-logos/plurk.svg" },
  { id: 2, title: "نویسندگان محبوب", desc: "جواد محمدی", value: "۲۸۰$+", image: "/src/assets/media/svg/brand-logos/telegram.svg" },
  { id: 3, title: "کاربران جدید", desc: "محمدی و سعیدی", value: "۲۵۰۰$+", image: "/src/assets/media/svg/brand-logos/bebo.svg" },
  { id: 4, title: "مشتریان فعال", desc: "جوادی و جمشیدی", value: "۶۸۴$+", image: "/src/assets/media/svg/brand-logos/kickstarter.svg" },
  { id: 5, title: "تم پرفروش", desc: "دیسکاو رابرو، اسپیانز", value: "۷۲۶$+", image: "/src/assets/media/svg/brand-logos/fox-hub.svg" },
  { id: 6, title: "اپلیکیشن", desc: "دارایی، مالیه سرمایه‌گذاری...", value: "۱۴۵$+", image: "/src/assets/media/svg/brand-logos/vimeo.svg" },
];

export default function TrendsList() {
  return (
    <div className="bg-(--bg-primary) rounded-2xl shadow-sm border border-(--border-primary) flex flex-col h-full p-6">
      
      {/* Header */}
      <div className="flex justify-between mb-8">
        <div className="">
          <h2 className="text-lg font-bold text-(--text-primary)">برترین‌ها</h2>
          <span className="text-xs text-(--text-secondary) mt-1 block">۴۰۰ عضو جدید</span>
        </div>
        <button className="w-8 h-8 rounded-lg bg-(--bg-secondary) hover:text-(--accent) flex items-center justify-center text-(--text-secondary) transition-colors cursor-pointer">
          <i className="ki-duotone ki-dots-square text-lg">
            <span className="path1"></span>
            <span className="path2"></span>
            <span className="path3"></span>
            <span className="path4"></span>
          </i>
        </button>
      </div>

      {/* List */}
      <div className="flex flex-col gap-6">
        {trendsData.map((item) => (
          <div key={item.id} className="flex items-center justify-between">
            
            {/* Info & Icon */}
            <div className="flex items-center gap-4">
              <div className={`w-11 h-11 rounded-xl ${item.image} flex items-center justify-center shrink-0 ${item.bg}`}>
                <img src={item.image} alt={item.title} className="w-full h-full" />
              </div>
              <div className="text-right">
                <div className="font-bold text-(--text-primary) hover:text-(--accent) transition-colors cursor-pointer">{item.title}</div>
                <div className="text-xs text-(--text-secondary) mt-1">{item.desc}</div>
              </div>
            </div>

            {/* Value */}
            <div className="font-bold text-(--text-primary) text-left">{item.value}</div>

          </div>
        ))}
      </div>

    </div>
  );
}