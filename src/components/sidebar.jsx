import { useEffect, useRef, useState } from "react";
import Dropdown from "./dropdown";
import Checkbox from "./checkbox";
import Switch from "./switch";

const Projects = [
    { id: 1, title: "الماس جنوب", desc: "جیران مرادی", logo: "src/assets/media/svg/brand-logos/plurk.svg" },
    { id: 2, title: "گزارش سریع", desc: "اندرس", logo: "src/assets/media/svg/brand-logos/vimeo.svg" },
    { id: 3, title: "اکانت سیستم مدیریت محتوا", desc: "ساتراس وب", logo: "src/assets/media/svg/brand-logos/bebo.svg" },
    { id: 4, title: "طراحی سایت", desc: "تیم ساتراس", logo: "src/assets/media/svg/brand-logos/kickstarter.svg" },
    { id: 5, title: "هاست ابری", desc: "امنیت برتر", logo: "src/assets/media/svg/brand-logos/balloon.svg" },
    { id: 6, title: "تالار گفتگو", desc: "توسعه‌دهنده", logo: "src/assets/media/svg/brand-logos/infography.svg" },
    { id: 7, title: "پنل مدیریتی", desc: "حرفه‌ای و نامحدود", logo: "src/assets/media/svg/brand-logos/disqus.svg" },
]

const userAvatar = [
    { id: 1, label: "", img: "src/assets/media/avatars/300-10.jpg" }
]
export default function Sidebar({ secondSidebarOpen, setSecondSidebarOpen }) {
    
    return (
        <div className="flex h-full relative">
            <div className="w-24 h-full flex flex-col border-l border-(--border-primary) items-center py-6">
                {/* logo */}
                <div className="h-12 flex justify-center font-bold text-xl">
                    داشبورد
                </div>

                {/* menu */}
                <nav className="mt-6 flex-1">
                    <ul className="space-y-1">
                        <SidebarItem label="پروژه‌ها" icon="ki-folder" />
                        <SidebarItem label="منو" icon="ki-element-11" />
                        <SidebarItem label="اشتراک" icon="ki-credit-cart" />
                        <SidebarItem label="وظیفه‌ها" icon="ki-check-square" />
                        <SidebarItem label="اعلان‌ها" icon="ki-notification" />
                        <SidebarItem label="نویسندگان" icon="ki-profile-user" />
                    </ul>
                </nav>

                {/* footer */}
                <div className="flex flex-col py-3">
                    <div>
                        <i className="ki-duotone ki-educare">
                            <span path="1"></span>
                            <span path="2"></span>
                            <span path="3"></span>
                            <span path="4"></span>
                        </i>
                    </div>
                    <div>
                        <i className="ki-duotone ki-chart-simple">
                            <span path="1"></span>
                            <span path="2"></span>
                            <span path="3"></span>
                            <span path="4"></span>
                        </i>
                    </div>
                    <div>
                        <i className="ki-duotone ki-element-11">
                            <span path="1"></span>
                            <span path="2"></span>
                            <span path="3"></span>
                            <span path="4"></span>
                        </i>
                    </div>
                    <div className="w-14 h-14 rounded-xl">
                        {userAvatar.map(item => (
                            <img src={item.img} className="rounded-lg" />
                        ))}
                    </div>
                </div>
            </div>
            <div className={`h-full min-h-0 flex flex-col bg-(--bg-primary)
                transition-all duration-300 ease-in-out
                ${secondSidebarOpen 
                    ? "opacity-100 w-80 px-3 py-6 border-l border-(--border-primary)" 
                    : "opacity-0 w-0 px-0 py-6 border-l-0"}`}
            >
                {/* Search */}
                <div className="flex w-full gap-2">
                    <SearchBox />
                    <FilterButton />
                </div>

                {/* Title */}
                <div className="mt-8 text-3xl font-bold origin-right">
                    پروژه‌ها
                </div>

                {/* List */}
                <div className="mt-8 flex flex-col min-h-0 overflow-y-auto overscroll-contain">
                    <a href="#">

                        {Projects.map(item => (
                            <div key={item.id} className="flex flex-1 gap-4 py-4">
                                <div className="w-8 h-8">
                                    <img src={item.logo} alt={item.title} />
                                </div>
                                <div>
                                    <div className="font-bold">{item.title}</div>
                                    <div className="text-sm">{item.desc}</div>
                                </div>
                            </div>
                        ))}
                    </a>
                </div>

                {/* Footer */}
                <button className="w-full min-w-0 py-3 mt-3 flex items-center justify-center gap-1 bg-(--bg-secondary) rounded-lg cursor-pointer
                    transition-all ease-out hover:bg-(--hover-bg) hover:text-(--accent) shrink-0">
                    <i className="ki-duotone ki-document opacity-50">
                        <span className="path1"></span>
                        <span className="path2"></span>
                    </i>
                    <span>اسناد و کامپوننت‌ها</span>
                </button>
            </div>
            <button
                onClick={() => setSecondSidebarOpen((current) => !current)}
                className="absolute -left-4 bottom-20 z-50 
                    w-8 h-8 shrink-0 flex items-center justify-center
                    rounded-lg bg-(--bg-primary)
                    border border-(--border-primary)
                    shadow-sm cursor-pointer
                    hover:bg-(--hover-bg) transition-colors"
            >
                <i className={`ki-duotone ki-arrow-left text-xl transition-transform duration-300 ${secondSidebarOpen ? "rotate-180" : "rotate-0"}`}>
                    <span className="path1"></span>
                    <span className="path2"></span>
                </i>
            </button>
        </div>
    );
}

function SidebarItem({ label, active, icon }) {
    return (
        <li
            className={`
                group relative flex items-center justify-center w-11 h-11 px-3 rounded-lg
                cursor-pointer transition-colors
                ${active
                    ? "bg-gray-100 text-gray-900"
                    : "text-gray-600 hover:bg-black/5"}
            `}
        >
            <a href="">
                <i className={`ki-duotone ${icon}`}
                    style={{ fontSize: "1.5rem", color: active ? "var(--accent)" : "var(--text-secondary)"  }}>
                    <span className="path1"></span>
                    <span className="path2"></span>
                    <span className="path3"></span>
                    <span className="path4"></span>
                </i>
            </a>

            <span
                className="
                    pointer-events-none absolute right-full top-1/2 -translate-y-1/2
                    whitespace-nowrap rounded-md bg-gray-50 px-5 py-3 text-xs text-(--text-primary)
                    drop-shadow-[0px_0px_14px_rgba(0,0,0,0.22)] shadow-black/45
                    opacity-0 scale-95 transition duration-150 ease-in-out
                    group-hover:opacity-100 group-hover:scale-100
                "
            >
                {label}
                <span
                    className="
                        absolute top-1/2 -translate-y-1/2 -right-1 w-2 h-2 rotate-45
                        bg-gray-50
                    "
                />
            </span>
        </li>
    );
}

function FilterButton(){
    const [open, setOpen] = useState(false);
    const dropdownRef = useRef(null);
    const [approved, setApproved] = useState(false);
    const [enabled, setEnabled] = useState(false);

    useEffect(() => {
        function handleClickOutside(event) {
            if (
            dropdownRef.current &&
            !dropdownRef.current.contains(event.target)
            ) {
            setOpen(false);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener(
            "mousedown",
            handleClickOutside
            );
        };
    }, []);

    return (

        <div ref={dropdownRef} className="relative shrink-0">
            <button
                onClick={() => setOpen(!open)}
                className={`w-11 h-11 hover:text-(--accent) rounded-lg
                    ${open ? "bg-(--hover-bg) text-(--accent)" : "bg-(--bg-secondary)"}
                    hover:bg-(--hover-bg) transition-colors cursor-pointer
                `}
            >
                <i className="ki-duotone ki-filter opacity-70">
                    <span className="path1"></span>
                    <span className="path2"></span>
                </i>
            </button>

            <div
            className={`
                absolute top-full right-0 mt-2 w-74 rounded-xl
                border border-(--border-primary) bg-(--bg-primary)
                shadow-lg p-4 z-50
                transition-all duration-150 ease-out
                ${open
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 -translate-y-2 pointer-events-none"}
            `}
            >
                <div className="text-l font-bold">فیلتر تنظیمات</div>
                <div className="border-(--border-primary)"></div>
                <div className="py-5">
                    <label className="form-label font-medium">وضعیت:</label>
                    <div>
                        <Dropdown
                        options={[
                            "تاییدشده",
                            "در انتظار",
                            "در حال پردازش",
                            "ردشده",
                        ]}
                        />
                    </div>
                </div>
                <div className="">
                    <label className="form-label font-medium">نوع عضویت:</label>
                    <div className="flex gap-6 py-1">    
                        <Checkbox label={"نویسنده"}/>
                        <Checkbox label={"مشتری"}/>
                    </div>
                </div>
                <div className="">
                    <label className="form-label font-medium">اعلان‌ها:</label>
                    <Switch
                        checked={enabled}
                        onChange={setEnabled}
                        label="فعال"
                    />
                </div>
                <button className="w-14 h-8 m-1 px-2 justify-items-end rounded-lg border-none bg-(--bg-secondary) hover:bg-(--hover-bg) focus:bg-(--hover-bg) cursor-pointer" type="submit">بازنشانی</button>
                <button className="w-14 h-8 m-1 px-2 justify-items-end rounded-lg border-none text-white bg-(--accent) hover:bg-(--accent-hover) focus:bg-(--accent-hover) cursor-pointer" type="submit">اعمال</button>
            </div>

        </div>
    );
}

function SearchBox() {
    const [open, setOpen] = useState(false);
    const searchRef = useRef(null);

    useEffect(() => {
        function handleClickOutside(event) {
            if (searchRef.current && !searchRef.current.contains(event.target)) {
                setOpen(false);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const recentSearches = [
        { id: 45789, title: "مدیریت کاربران", icon: "ki-laptop" },
        { id: 84050, title: "آمار پروژه‌ها", icon: "ki-chart-simple" },
        { id: 84250, title: "اپلیکیشن مانیتورینگ", icon: "ki-chart" },
        { id: 67945, title: "پرسش‌های رایج", icon: "ki-chart-line-down" },
        { id: 86250, title: "اپلیکیشن کیت پرو", icon: "ki-sms" },
        { id: 45690, title: "اپلیکیشن فونیکس", icon: "ki-bank" },
        { id: 24005, title: "انتشار صفحه‌ی لندینگ طراح", icon: "ki-category" },
    ];

    return (
        <div ref={searchRef} className="relative flex-1 min-w-0">
            
            <div className="relative flex items-center w-full">
                
                <i className="ki-duotone ki-magnifier absolute right-3 text-(--text-secondary) opacity-70 pointer-events-none text-xl">
                    <span className="path1"></span>
                    <span className="path2"></span>
                </i>
                <input 
                    type="search" 
                    placeholder="جستجو..." 
                    onClick={() => setOpen(true)}
                    className="w-full h-11 -mr-4 pr-9 pl-4 transition-colors rounded-lg text-(--text-primary)
                    bg-(--bg-secondary) hover:bg-(--hover-bg) focus:bg-(--hover-bg) focus:outline-none" 
                />
            </div>

            <div className={`fixed inset-0 z-40 transition-opacity duration-150
                ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
                onClick={() => setOpen(false)}
            />

            <div className={`absolute top-full right-0 mt-2 w-80 min-h-64 rounded-xl
                border border-(--border-primary) bg-(--bg-primary) shadow-lg p-4 z-50
                origin-top transition-all duration-150 ease-out
                ${open ? "opacity-100 scale-100 pointer-events-auto" : "opacity-0 scale-95 pointer-events-none"}`}
            >
                <div className="text-sm font-bold text-(--text-secondary) mb-3">جستجوهای اخیر</div>

                <div className="max-h-64 overflow-y-auto overscroll-contain overflow-x-hidden space-y-1">
                    {recentSearches.map((item) => (
                        <div key={item.id} className="flex items-center py-2 px-2 rounded-lg hover:bg-(--hover-bg) transition-colors cursor-pointer group">
                            <i className={`ki-duotone ${item.icon} text-(--text-secondary) group-hover:text-(--accent) transition-colors text-lg`}>
                                <span className="path1"></span>
                                <span className="path2"></span>
                                <span className="path3"></span>
                                <span className="path4"></span>
                            </i>

                            <div className="flex-1 min-w-0 mr-3">
                                <div className="truncate text-(--text-primary) text-sm font-medium transition-colors">
                                    {item.title}
                                </div>
                                <div className="mt-0.5 text-[11px] text-(--text-secondary)">#{item.id}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}