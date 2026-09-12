const announcementsData = [
  { id: 1, title: "جشن ناهار گروهی", desc: "سررسید در ۲ روز", value: "۲۸%+", color: "text-(--warning)", bg: "bg-(--warning-soft)", icon: "ki-abstract-26" },
  { id: 2, title: "بهینه سازی پیمایش", desc: "سررسید در ۲ روز", value: "۵۰%+", color: "text-(--info)", bg: "bg-(--info-soft)", icon: "ki-element-11" },
  { id: 3, title: "تغییر نام برنامه ریزی استراتژی", desc: "سررسید در ۵ روز", value: "۲۷%-", color: "text-(--danger)", bg: "bg-(--danger-soft)", icon: "ki-abstract-41" },
  { id: 4, title: "استراتژی اهداف محصول", desc: "سررسید در ۷ روز پیش", value: "۸%+", color: "text-(--purple)", bg: "bg-(--purple-soft)", icon: "ki-briefcase" },
];

export default function AnnouncementsList() {
  return (
    <div className="bg-(--bg-primary) rounded-2xl shadow-sm border border-(--border-primary) flex flex-col h-full p-6">
      
      {/* Header */}
      <div className="flex items-start justify-between mb-8">
        <h2 className="text-lg font-bold text-(--text-primary)">اعلان ها</h2>
        <button className="w-8 h-8 rounded-lg bg-(--bg-secondary) hover:text-(--accent) flex items-center justify-center text-(--text-secondary) transition-colors cursor-pointer shrink-0">
          <i className="ki-duotone ki-dots-square text-lg">
            <span className="path1"></span>
            <span className="path2"></span>
            <span className="path3"></span>
            <span className="path4"></span>
          </i>
        </button>
      </div>

      {/* List */}
      <div className="flex flex-col gap-4">
        {announcementsData.map((item) => (
          <div key={item.id} className={`flex items-center justify-between p-4 rounded-xl ${item.bg}`}>
            
            {/* Info & Icon */}
            <div className="flex items-center gap-3">
              {/* Wrapper forces color inheritance */}
              <div className={`flex items-center justify-center ${item.color}`}>
                <i className={`ki-duotone ${item.icon} text-2xl`}>
                  <span className="path1"></span>
                  <span className="path2"></span>
                  <span className="path3"></span>
                  <span className="path4"></span>
                </i>
              </div>
              <div>
                <div className="font-bold text-sm text-(--text-primary) hover:text-(--accent) transition-colors cursor-pointer">
                  {item.title}
                </div>
                <div className="text-xs text-(--text-secondary) mt-1">{item.desc}</div>
              </div>
            </div>

            {/* Value */}
            <div className={`font-bold text-sm shrink-0 ${item.color}`}>
              {item.value}
            </div>
            
          </div>
        ))}
      </div>

    </div>
  );
}