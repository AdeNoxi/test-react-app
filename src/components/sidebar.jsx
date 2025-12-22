export default function Sidebar() {
    return (
        <div className="w-full h-full flex flex-col px-4 py-6">
            {/* logo */}
            <div className="h-12 flex items-center font-bold text-xl">
                داشبورد
            </div>

            {/* menu */}
            <nav className="mt-10 flex-1">
                <ul className="space-y-1">
                    <SidebarItem lable="پروژه‌ها" />
                    <SidebarItem lable="منو" />
                    <SidebarItem lable="اشتراک" />
                    <SidebarItem lable="وظیفه‌ها" />
                    <SidebarItem lable="اعلان‌ها" />
                    <SidebarItem lable="نویسندگان" />
                </ul>
            </nav>
        </div>
    );
}

function SidebarItem({ lable, active }) {
    return (
        <li
        className={`
            group relative
            flex items-center justify-center w-11 h-11 px-3 rounded-lg cursor-pointer
            transition-colors
            ${active
                ? "bg-gray-100 text-gray-900"
                :"text-gray-600 hover:bg-black/5"}
        `}>
            {/* Icon Placeholder */}
            <span className="w-9 h-9 rounded-full bg-gray-400 shrink-0" />
            <span className="
            pointer-events-none
            absolute right-full mr-3
            whitespace-nowrap
            rounded-md bg-gray-50 px-5 py-3
            text-xs text-black
            drop-shadow-[0px_0px_14px_rgba(0,0,0,0.22)] shadow-black/45
            opacity-0 scale-95
            transition
            duration-150 ease-in-out
            group-hover:opacity-100
            "
            >
                {lable}
                <span
                    className="
                    absolute top-1/2 -translate-y-1/2
                    -right-1
                    w-2 h-2
                    rotate-45
                    bg-white
                    "
                />
            </span>
        </li>
    );
}