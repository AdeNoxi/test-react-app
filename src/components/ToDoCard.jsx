const ToDos = [
    { id: 1, title: "ساختن لوگوی فروشگاه", desc: "۲ روز تا سررسید", value: "جدید", color: "text-(--info)", bg: "bg-(--info-soft)" },
    { id: 2, title: "جلسه‌ی ذی‌نفعان", desc: "۳ روز تا سررسید", value: "جدید", color: "text-(--success)", bg: "bg-(--success-soft)" },
    { id: 3, title: "ارزیابی", desc: "۵ روز تا سررسید", value: "جدید", color: "text-(--warning)", bg: "bg-(--warning-soft)" },
    { id: 4, title: "ویترین برنامه", desc: "۲ روز تا سررسید", value: "جدید", color: "text-(--success)", bg: "bg-(--success-soft)" },
    { id: 5, title: "الزامات پروژه‌ها", desc: "۱۲ روز تا سررسید", value: "جدید", color: "text-(--danger)", bg: "bg-(--danger-soft)" },
    { id: 6, title: "به‌روزرسانی مشتریان", desc: "۷ روز تا سررسید", value: "جدید", color: "text-(--info)", bg: "bg-(--info-soft)" },
];

export default function ToDoCard() {
    return (
        <div className="bg-(--bg-primary) rounded-2xl shadow-sm border border-(--border-primary) flex flex-col h-full p-6">
            
            {/* Header */}
            <div className="flex items-start justify-between mb-8">
                <div>
                    <h2 className="text-lg font-bold text-(--text-primary)">باید انجام شود</h2>
                </div>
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
            <div className="flex flex-col gap-6">
                {ToDos.map((item) => (
                    <div key={item.id} className="flex items-center justify-between">
                        
                        {/* Right Side: Line & Texts */}
                        <div className="flex items-center gap-4">
                            {/* خط عمودی: bg-current رنگ رو از کلاس text که توی item.color هست می‌خونه */}
                            <div className={`w-1 h-10 rounded-full bg-current shrink-0 ${item.color}`}></div>
                            
                            <div>
                                <div className="font-bold text-sm text-(--text-primary) hover:text-(--accent) transition-colors cursor-pointer">
                                    {item.title}
                                </div>
                                <div className="text-xs text-(--text-secondary) mt-1">{item.desc}</div>
                            </div>
                        </div>

                        {/* Left Side: Badge */}
                        <div className={`flex items-center justify-center px-3 py-1.5 rounded-lg text-xs font-bold shrink-0 ${item.bg} ${item.color}`}>
                            {item.value}
                        </div>
                        
                    </div>
                ))}
            </div>
            
        </div>
    );
}