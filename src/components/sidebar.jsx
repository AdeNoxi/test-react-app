import { useEffect, useRef, useState } from "react";
import Dropdown from "./dropdown";
import Checkbox from "./checkbox";
import Switch from "./switch";

export default function Sidebar({ secondSidebarOpen, setSecondSidebarOpen }) {
    
    return (
        <div className="flex h-full">
            <div className="w-24 h-full flex flex-col pl-20 px-8 py-6">
                {/* logo */}
                <div className="h-12 flex items-center font-bold text-xl">
                    داشبورد
                </div>

                {/* menu */}
                <nav className="mt-6 flex-1">
                    <ul className="space-y-1">
                        <SidebarItem lable="پروژه‌ها" icon="ki-folder" />
                        <SidebarItem lable="منو" icon="ki-element-11" />
                        <SidebarItem lable="اشتراک" icon="ki-credit-cart" />
                        <SidebarItem lable="وظیفه‌ها" icon="ki-check-square" />
                        <SidebarItem lable="اعلان‌ها" icon="ki-notification" />
                        <SidebarItem lable="نویسندگان" icon="ki-profile-user" />
                    </ul>
                </nav>

                {/* footer */}
                <div className="flex flex-col flex-col-auto">

                </div>
            </div>
            <div className={`w-80 h-full min-h-0 flex flex-col border-x border-(--border-primary) px-3 py-6
                transition-all duration-300 ease-in-out
                ${secondSidebarOpen ? "opacity-100 w-80" : "opacity-0 overflow-hidden w-0 pointer-events-none"}`}>

                {/* Search */}
                <div className="flex relative gap-2">
                    <SearchBox />
                    <FilterButton />
                </div>

                {/* Title */}
                <div className="mt-8 text-3xl font-bold origin-right">
                    پروژه‌ها
                </div>

                {/* List */}
                <div className="mt-8 flex-1 min-h-0 overflow-y-auto overscroll-contain">
                    Projects...
                </div>

                {/* Footer */}
                <button className="w-full min-w-0 py-3 mt-3 flex items-center justify-center gap-1 bg-(--bg-secondary) rounded-lg cursor-pointer
                    transition-all ease-in-out hover:bg-(--hover-bg) hover:text-(--accent) shrink-0">
                    <i className="ki-duotone ki-document opacity-50">
                        <span className="path1"></span>
                        <span className="path2"></span>
                    </i>
                    <span>اسناد و کامپوننت‌ها</span>
                </button>
            </div>
            <button
                onClick={() => setSecondSidebarOpen((current) => !current)}
                className="relative self-end mb-6
                    w-8 h-8 shrink-0 flex items-center justify-center
                    rounded-lg bg-(--bg-primary)
                    border border-(--border-primary)
                    shadow-sm cursor-pointer z-50
                    hover:bg-(--hover-bg) transition-colors"
            >
                <i
                    className={`ki-duotone ki-arrow-left text-xl
                        transition-transform duration-300
                        ${secondSidebarOpen ? "rotate-180" : "rotate-0"}`}
                >
                    <span className="path1"></span>
                    <span className="path2"></span>
                </i>
            </button>
        </div>
    );
}

function SidebarItem({ lable, active, icon }) {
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
                    pointer-events-none absolute right-full mr-3 top-1/2 -translate-y-1/2
                    whitespace-nowrap rounded-md bg-gray-50 px-5 py-3 text-xs text-black
                    drop-shadow-[0px_0px_14px_rgba(0,0,0,0.22)] shadow-black/45
                    opacity-0 scale-95 transition duration-150 ease-in-out
                    group-hover:opacity-100 group-hover:scale-100
                "
            >
                {lable}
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

        <div ref={dropdownRef} className="relative">
            <button
                onClick={() => setOpen(!open)}
                className={`h-11 px-4 hover:text-(--accent) rounded-lg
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
                    <label className="form-lable font-medium">وضعیت:</label>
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
                    <label className="form-lable font-medium">نوع عضویت:</label>
                    <div className="py-1">    
                        <input className="align-text-bottom px-4 w-4 h-4 rounded-md bg-(--bg-primary) accent-(--accent) cursor-pointer transition-all" type="checkbox"/>
                        <label className="px-1">
                            نویسنده
                        </label>
                        <input type="checkbox"/>
                        <label className="px-1">
                            مشتری
                        </label>
                    </div>
                </div>
                <div className="">
                    <label className="form-lable font-medium">اعلان‌ها:</label>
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
        <div ref={searchRef} className="flex">
            <i className="ki-duotone ki-magnifier absolute right-6 top-8 -translate-y-1/2 opacity-80">
                <span className="path1"></span>
                <span className="path2"></span>
            </i>
            <input type="text" placeholder="جستجو..." onClick={() => setOpen(true)}
                className="w-full h-11 transition-colors pr-11 rounded-lg
                bg-(--bg-secondary) hover:bg-(--hover-bg) focus:bg-(--hover-bg) focus:outline-none focus:ring-0" />
                
            <div className={`fixed inset-0 z-40 transition-opacity duration-150
                ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
                onClick={() => setOpen(false)}
            />

            <div className={`absolute shrink-0 top-full right-0 mt-2 w-full min-h-64 rounded-xl
                border border-(--border-primary) bg-(--bg-primary) shadow-lg p-4 z-50
                origin-top transition-all duration-150 ease-out
                ${open ? "opacity-100 scale-100 pointer-events-auto"
                : "opacity-0 scale-95 pointer-events-none"}`}
            >
                <div className="text-lg font-bold">جستجو</div>

                <div className="mt-4 max-h-64 overflow-y-scroll overscroll-contain overflow-x-hidden">
                    {recentSearches.map((item) => (
                        <div key={item.id} className="flex items-center py-3 rounded-lg">
                            <i className={`ki-duotone ${item.icon} text-(--accent)`}>
                                <span className="path1"></span>
                                <span className="path2"></span>
                                <span className="path3"></span>
                                <span className="path4"></span>
                            </i>

                            <div className="flex-1 min-w-0 mr-3">
                                <div className="truncate hover:text-(--accent) transition-colors cursor-pointer">
                                    {item.title}
                                </div>
                                <div className="mt-1 text-xs opacity-50">#{item.id}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}