const authorsData = [
  { id: 1, name: "مرادی نیا", role: "مدیر پروژه", avatar: "https://i.pravatar.cc/150?img=27" },
  { id: 2, name: "محسن برومند", role: "PHP, SQLite, Artisan CLI", avatar: "https://i.pravatar.cc/150?img=63" },
  { id: 3, name: "رضا علی آبادی", role: "PHP, SQLite, Artisan CLI", avatar: "https://i.pravatar.cc/150?img=8" },
  { id: 4, name: "محمد رضایی", role: "PHP, SQLite, Artisan CLI", avatar: "https://i.pravatar.cc/150?img=11" },
  { id: 5, name: "علی کاربر", role: "PHP, SQLite, Artisan CLI", avatar: "https://i.pravatar.cc/150?img=60" },
];

export default function AuthorsList() {
  return (
    <div className="bg-(--bg-primary) rounded-2xl shadow-sm border border-(--border-primary) flex flex-col h-full p-6">
      
      {/* Header */}
      <div className="flex items-start justify-between mb-8">
        <h2 className="text-lg font-bold text-(--text-primary)">نویسندگان</h2>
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
        {authorsData.map((item) => (
          <div key={item.id} className="flex items-center gap-4">
            
            {/* Avatar (RTL Native: Appears on the right) */}
            <div className="w-12 h-12 rounded-full overflow-hidden shrink-0 bg-(--bg-secondary)">
              <img src={item.avatar} alt={item.name} className="w-full h-full object-cover" />
            </div>

            {/* Info */}
            <div>
              <div className="font-bold text-sm text-(--text-primary) hover:text-(--accent) transition-colors cursor-pointer">
                {item.name}
              </div>
              <div className="text-xs text-(--text-secondary) mt-1">{item.role}</div>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}