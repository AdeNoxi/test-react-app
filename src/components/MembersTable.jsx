import { useState } from "react";
import Checkbox from "./checkbox";

const membersData = [
  { id: 1, name: "نیلا آریامهر", skills: "HTML, JS, ReactJS", company: "ساتراس", role: "طراحی Web", progress: 50, color: "bg-emerald-500", avatar: "https://i.pravatar.cc/150?img=32" },
  { id: 2, name: "مریم کریمی", skills: "C#, ASP.NET, MS SQL", company: "غلامی", role: "Houses & Hotels", progress: 70, color: "bg-rose-500", avatar: "https://i.pravatar.cc/150?img=47" },
  { id: 3, name: "بهراد خسروی", skills: "PHP, Laravel, VueJS", company: "جوادی", role: "جابجایی", progress: 60, color: "bg-blue-500", avatar: "https://i.pravatar.cc/150?img=12" },
  { id: 4, name: "نسترن کاویانی", skills: "Python, PostgreSQL, ReactJS", company: "کاویانی", role: "بیمه", progress: 50, color: "bg-amber-500", avatar: "https://i.pravatar.cc/150?img=26" },
  { id: 5, name: "پوریا دوستدار", skills: "HTML, JS, ReactJS", company: "جوادی", role: "کارگردان هنری", progress: 90, color: "bg-purple-500", avatar: "https://i.pravatar.cc/150?img=60" },
];

export default function MembersTable({ setInviteOpen }) {

  const [selectedRows, setSelectedRows] = useState([]);

  const isAllSelected = selectedRows.length === membersData.length && membersData.length > 0;

  const handleSelectAll = (isChecked) => {
    if (isChecked) {
      setSelectedRows(membersData.map(item => item.id));
    } else {
      setSelectedRows([]);
    }
  };

  const handleSelectRow = (id, isChecked) => {
    if (isChecked) {
      setSelectedRows(prev => [...prev, id]);
    } else {
      setSelectedRows(prev => prev.filter(rowId => rowId !== id));
    }
  };

  return (
    <div className="bg-(--bg-primary) rounded-2xl p-6 shadow-sm border border-(--border-primary) h-full">
      
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="text-right">
          <h2 className="text-lg font-bold text-(--text-primary)">آمار اعضا</h2>
          <span className="text-xs text-(--text-secondary)">بالای ۵۰۰ عضو</span>
        </div>
        <button 
          onClick={() => setInviteOpen(true)}
          className="flex items-center gap-2 bg-(--bg-secondary) hover:bg-(--hover-bg) text-xs font-semibold px-4 py-2.5 rounded-lg text-(--text-primary) transition cursor-pointer">
          <i className="ki-duotone ki-plus text-sm">
            <span className="path1"></span>
            <span className="path2"></span>
          </i>
          <span>عضو جدید</span>
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-right text-xs">
          <thead>
            <tr className="text-(--text-secondary) font-normal border-b border-(--border-primary)">
              <th className="pb-3 w-8 pr-2">
                <Checkbox 
                  checked={isAllSelected} 
                  onChange={handleSelectAll} 
                />
              </th>
              <th className="pb-3">نویسندگان</th>
              <th className="pb-3">کمپانی</th>
              <th className="pb-3 w-32">پیشروی</th>
              <th className="pb-3 text-center w-36 pl-2">عملیات</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-(--border-primary)">
            {membersData.map((item) => (
              <tr 
                key={item.id} 
                className={`transition-colors cursor-pointer ${
                  selectedRows.includes(item.id) ? 'bg-(--hover-bg)' : 'hover:bg-(--hover-bg)'
                }`}
              >
                
                {/* 1. Checkbox */}
                <td className="py-4 pr-2">
                  <Checkbox 
                    checked={selectedRows.includes(item.id)} 
                    onChange={(isChecked) => handleSelectRow(item.id, isChecked)} 
                  />
                </td>

                {/* 2. Avatar & User Info */}
                <td className="py-4">
                  <div className="flex items-center gap-3">
                    <img src={item.avatar} alt={item.name} className="w-10 h-10 rounded-xl object-cover" />
                    <div>
                      <div className="font-bold text-(--text-primary)">{item.name}</div>
                      <div className="text-[11px] text-(--text-secondary) mt-0.5">{item.skills}</div>
                    </div>
                  </div>
                </td>

                {/* 3. Company & Role */}
                <td className="py-4">
                  <div className="font-bold text-(--text-primary)">{item.company}</div>
                  <div className="text-11px text-(--text-secondary) mt-0.5">{item.role}</div>
                </td>

                {/* 4. Progress */}
                <td className="py-4">
                  <div className="w-full max-w-7rem flex flex-col gap-1.5">
                    <span className="text-11px font-bold text-(--text-secondary)">{item.progress}%</span>
                    <div className="h-1.5 w-full bg-(--bg-secondary) rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${item.color}`}
                        style={{ width: `${item.progress}%` }}
                      />
                    </div>
                  </div>
                </td>

                {/* 5. Actions */}
                <td className="py-4 pl-2">
                  <div className="flex items-center justify-end gap-2">
                    <button className="w-8 h-8 rounded-lg bg-(--bg-secondary) hover:text-(--accent) flex items-center justify-center text-(--text-secondary) transition-colors cursor-pointer">
                      <i className="ki-duotone ki-switch">
                        <span className="path1"></span>
                        <span className="path2"></span>
                      </i>
                    </button>
                    <button className="w-8 h-8 rounded-lg bg-(--bg-secondary) hover:text-(--accent) flex items-center justify-center text-(--text-secondary) transition-colors cursor-pointer">
                      <i className="ki-duotone ki-pencil">
                        <span className="path1"></span>
                        <span className="path2"></span>
                      </i>
                    </button>
                    <button className="w-8 h-8 rounded-lg bg-(--bg-secondary) hover:text-(--accent) flex items-center justify-center text-(--text-secondary) transition-colors cursor-pointer">
                      <i className="ki-duotone ki-trash">
                        <span className="path1"></span>
                        <span className="path2"></span>
                        <span className="path3"></span>
                        <span className="path4"></span>
                        <span className="path5"></span>
                      </i>
                    </button>
                  </div>
                </td>

              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}