import { useState } from 'react';

const productsData = [
  { id: 1, title: "برد سیمونز", desc: "خالق فیلم", tech: "React, HTML", statusText: "تایید شده", statusColor: "text-(--info)", statusBg: "bg-(--info-soft)", logo: "src/assets/media/svg/brand-logos/plurk.svg" },
  { id: 2, title: "محبوب نویسندگان", desc: "موفق ترین", tech: "Python, MYSQL", statusText: "درحال پردازش", statusColor: "text-(--warning)", statusBg: "bg-(--warning-soft)", logo: "src/assets/media/svg/brand-logos/telegram.svg" },
  { id: 3, title: "جدید کاربران", desc: "کاربران عالی", tech: "Laravel", statusText: "موفقیت آمیز", statusColor: "text-(--success)", statusBg: "bg-(--success-soft)", logo: "src/assets/media/svg/brand-logos/vimeo.svg" },
  { id: 4, title: "فعال مشتریان", desc: "خالق فیلم", tech: "#AngularJS, C", statusText: "رد شد", statusColor: "text-(--danger)", statusBg: "bg-(--danger-soft)", logo: "src/assets/media/svg/brand-logos/bebo.svg" },
  { id: 5, title: "تم پرفروش", desc: "برتر مشتریان", tech: "ReactJS, Ruby", statusText: "درحال پردازش", statusColor: "text-(--warning)", statusBg: "bg-(--warning-soft)", logo: "src/assets/media/svg/brand-logos/kickstarter.svg" },
];

export default function LatestProducts() {
  const [activeTab, setActiveTab] = useState('month');
  const [isFading, setIsFading] = useState(false);

  const handleTabChange = (tab) => {
    // اگه روی همون تب فعال کلیک کرد، هیچ کاری نکن
    if (tab === activeTab) return;
    
    // اول لیست رو نامرئی می‌کنیم
    setIsFading(true);
    
    // بعد از ۲۰۰ میلی‌ثانیه دیتا رو عوض می‌کنیم و لیست رو دوباره مرئی می‌کنیم
    setTimeout(() => {
      setActiveTab(tab);
      setIsFading(false);
    }, 200);
  };

  const filteredProducts = 
    activeTab === 'day' ? productsData.slice(0, 2) :
    activeTab === 'week' ? productsData.slice(0, 3) :
    productsData;

  return (
    <div className="bg-(--bg-primary) rounded-2xl shadow-sm border border-(--border-primary) flex flex-col h-full p-6">
      
      {/* Header */}
      <div className="flex items-start justify-between mb-8">
        <div>
          <h2 className="text-lg font-bold text-(--text-primary)">آخرین محصولات</h2>
          <span className="text-xs text-(--text-secondary) mt-1 block">بیشتر از ۴۰۰ محصول جدید</span>
        </div>
        
        {/* Tabs */}
        <div className="flex items-center bg-(--bg-secondary) p-1 rounded-lg">
          <button 
            onClick={() => handleTabChange('day')}
            className={`px-4 py-1.5 text-xs font-bold transition-colors cursor-pointer rounded-md ${
              activeTab === 'day' ? 'text-(--text-primary) bg-(--bg-primary) shadow-sm' : 'text-(--text-secondary) hover:text-(--text-primary)'
            }`}
          >
            روز
          </button>
          <button 
            onClick={() => handleTabChange('week')}
            className={`px-4 py-1.5 text-xs font-bold transition-colors cursor-pointer rounded-md ${
              activeTab === 'week' ? 'text-(--text-primary) bg-(--bg-primary) shadow-sm' : 'text-(--text-secondary) hover:text-(--text-primary)'
            }`}
          >
            هفته
          </button>
          <button 
            onClick={() => handleTabChange('month')}
            className={`px-4 py-1.5 text-xs font-bold transition-colors cursor-pointer rounded-md ${
              activeTab === 'month' ? 'text-(--text-primary) bg-(--bg-primary) shadow-sm' : 'text-(--text-secondary) hover:text-(--text-primary)'
            }`}
          >
            ماه
          </button>
        </div>
      </div>

      {/* List */}
      <div className={`flex flex-col gap-6 transition-opacity duration-200 ease-in-out ${isFading ? 'opacity-0' : 'opacity-100'}`}>
        {filteredProducts.map(item => (
          <div key={item.id} className="flex items-center gap-4">
            
            {/* Logo & Info */}
            <div className="flex items-center gap-4 flex-1">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 bg-(--bg-secondary) p-2.5">
                <img src={item.logo} alt={item.title} className="w-full h-full object-contain" />
              </div>
              <div>
                <div className="font-bold text-sm text-(--text-primary) hover:text-(--accent) transition-colors cursor-pointer">{item.title}</div>
                <div className="text-xs text-(--text-secondary) mt-1">{item.desc}</div>
              </div>
            </div>

            {/* Tech Stack */}
            <div className="text-sm font-medium text-(--text-secondary) w-32 hidden sm:block">
              {item.tech}
            </div>

            {/* Status Badge */}
            <div className={`px-3 py-1.5 rounded-md text-xs font-bold shrink-0 w-24 text-center ${item.statusBg} ${item.statusColor}`}>
              {item.statusText}
            </div>

            {/* Action Button */}
            <button className="w-8 h-8 rounded-lg bg-(--bg-secondary) hover:text-(--accent) flex items-center justify-center text-(--text-secondary) transition-colors cursor-pointer shrink-0">
              <i className="ki-duotone ki-arrow-left text-lg">
                <span className="path1"></span>
                <span className="path2"></span>
              </i>
            </button>

          </div>
        ))}
      </div>

    </div>
  );
}