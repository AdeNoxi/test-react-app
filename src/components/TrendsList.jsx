const competitionsData = [
  { id: 1, title: "جام و سبز", desc: "انواع بزرگراه ها را مطالعه کنید", author: "Agbik", authorColor: "text-(--success)", sales: "۲۴,۹۰۰", image: "src/assets/media/stock/600x400/img-3.jpg" },
  { id: 2, title: "قلب‌های زرد", desc: "انواع بزرگراه ها را مطالعه کنید", author: "KeenThemes", authorColor: "text-(--warning)", sales: "۷۰,۳۸۰", image: "src/assets/media/stock/600x400/img-4.jpg" },
  { id: 3, title: "نایک و آبی", desc: "انواع بزرگراه ها را مطالعه کنید", author: "Invision Inc", authorColor: "text-(--info)", sales: "۷,۲۰۰", image: "src/assets/media/stock/600x400/img-5.jpg" },
  { id: 4, title: "ربات قرمز", desc: "انواع بزرگراه ها را مطالعه کنید", author: "فیگما استودیو", authorColor: "text-(--success)", sales: "۳۶,۴۵۰", image: "src/assets/media/stock/600x400/img-6.jpg" },
  { id: 5, title: "بشقاب دسرها", desc: "گرایش ها و بررسی های شتایی", author: "فیگما استودیو", authorColor: "text-(--success)", sales: "۶۴,۷۵۳", image: "src/assets/media/stock/600x400/img-7.jpg" },
];

export default function CompetitionsList() {
  return (
    <div className="bg-(--bg-primary) rounded-2xl shadow-sm border border-(--border-primary) flex flex-col h-full p-6">
      
      {/* Header */}
      <div className="flex items-start justify-between mb-8">
        <div className="text-right">
          <h2 className="text-lg font-bold text-(--text-primary)">ترندها</h2>
          <span className="text-xs text-(--text-secondary) mt-1 block">رویه‌های جدید در دنیای فناوری</span>
        </div>
        <button className="w-8 h-8 rounded-lg bg-(--bg-secondary) hover:text-(--accent) flex items-center justify-center text-(--text-secondary) transition-colors cursor-pointer">
          <i className="ki-duotone ki-category text-lg">
            <span className="path1"></span>
            <span className="path2"></span>
            <span className="path3"></span>
            <span className="path4"></span>
          </i>
        </button>
      </div>

      {/* List */}
      <div className="flex flex-col gap-6">
        {competitionsData.map((item) => (
          <div key={item.id} className="flex items-center justify-between">
            
            {/* Info & Image */}
            <div className="flex items-center gap-4 text-right">
              <div className="w-14 h-14 rounded-xl shrink-0 overflow-hidden bg-(--bg-secondary)">
                <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
              </div>
              <div>
                <div className="font-bold text-(--text-primary) hover:text-(--accent) transition-colors cursor-pointer">{item.title}</div>
                <div className="text-xs text-(--text-secondary) mt-1">{item.desc}</div>
                <div className="text-xs mt-1 text-(--text-secondary)">
                  توسط: <span className={`${item.authorColor} cursor-pointer hover:opacity-80 transition-opacity`}>{item.author}</span>
                </div>
              </div>
            </div>

            {/* Sales */}
            <div className="text-left">
              <div className="font-bold text-(--text-primary)">{item.sales}</div>
              <div className="text-xs text-(--text-secondary) mt-1">فروش</div>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}