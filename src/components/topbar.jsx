import { useEffect, useRef, useState } from "react";

export default function Topbar({ chatOpen, setChatOpen, inviteOpen, setInviteOpen, createAppOpen, setCreateAppOpen }) {
    const [theme, setTheme] = useState("system");

    return (
        <div className="h-full flex items-center justify-between px-6">
            <div className="flex flex-col justify-center">
                <h1 className="text-xl font-bold leading-6">
                    داشبورد
                </h1>
                <div className="flex items-center gap-2 mt-1 text-xs opacity-50">
                    <span>خانه</span>
                    <span>/</span>
                    <span>داشبوردها</span>
                    <span>/</span>
                    <span>پیش‌فرض</span>
                </div>
            </div>

            <div className="flex items-center gap-2">
                <button
                    onClick={() => setInviteOpen(true)}
                    className="h-10 px-4 flex items-center gap-2 rounded-lg bg-(--accent) text-white hover:bg-(--accent-hover) transition-colors cursor-pointer"
                >
                    <i className="ki-duotone ki-plus text-lg">
                        <span className="path1"></span>
                        <span className="path2"></span>
                    </i>

                    <span className="text-sm font-medium">
                        عضو جدید
                    </span>
                </button>

                <button
                    onClick={() => setCreateAppOpen(true)}
                    className="h-10 px-4 flex gap-1 rounded-lg
                        items-center justify-center
                        bg-(--bg-secondary) hover:bg-(--hover-bg)
                        hover:text-(--accent) transition-colors
                        cursor-pointer text-sm font-medium"
                >
                    <i className="ki-duotone ki-document text-lg">
                        <span class="path1"></span>
                        <span class="path2"></span>
                    </i>
                    <span className="text-sm font-medium">
                        اپلیکیشن جدید
                    </span>
                </button>

                {/* <button
                    className="w-10 h-10 flex items-center justify-center rounded-lg bg-(--bg-secondary) hover:bg-(--hover-bg) hover:text-(--accent) transition-colors cursor-pointer"
                >
                    <i class="ki-duotone ki-night-day theme-light-show fs-2">
                        <span class="path1"></span>
                        <span class="path2"></span>
                        <span class="path3"></span>
                        <span class="path4"></span>
                        <span class="path5"></span>
                        <span class="path6"></span>
                        <span class="path7"></span>
                        <span class="path8"></span>
                        <span class="path9"></span>
                        <span class="path10"></span>
                    </i>
                </button> */}

                <div className="h-10 flex items-center p-1 rounded-lg bg-(--bg-secondary)">
                    <button
                        onClick={() => setTheme("light")}
                        className={`w-9 h-8 flex items-center justify-center rounded-md transition-all cursor-pointer ${
                            theme === "light"
                                ? "bg-(--bg-primary) text-(--accent) shadow-sm"
                                : "opacity-60 hover:opacity-100"
                        }`}
                    >
                        <i class="ki-duotone ki-night-day theme-light-show fs-2">
                            <span className="path1"></span>
                            <span className="path2"></span>
                            <span className="path3"></span>
                            <span className="path4"></span>
                            <span className="path5"></span>
                            <span className="path6"></span>
                            <span className="path7"></span>
                            <span className="path8"></span>
                            <span className="path9"></span>
                            <span className="path10"></span>
                        </i>
                    </button>

                    <button
                        onClick={() => setTheme("system")}
                        className={`w-9 h-8 flex items-center justify-center rounded-md transition-all cursor-pointer ${
                            theme === "system"
                                ? "bg-(--bg-primary) text-(--accent) shadow-sm"
                                : "opacity-60 hover:opacity-100"
                        }`}
                    >
                        <i className="ki-duotone ki-screen text-lg">
                            <span className="path1"></span>
                            <span className="path2"></span>
                            <span className="path3"></span>
                            <span className="path4"></span>
                        </i>
                    </button>

                    <button
                        onClick={() => setTheme("dark")}
                        className={`w-9 h-8 flex items-center justify-center rounded-md transition-all cursor-pointer ${
                            theme === "dark"
                                ? "bg-(--bg-primary) text-(--accent) shadow-sm"
                                : "opacity-60 hover:opacity-100"
                        }`}
                    >
                        <i className="ki-duotone ki-moon text-lg">
                            <span className="path1"></span>
                            <span className="path2"></span>
                        </i>
                    </button>
                </div>

                <button
                    onClick={() => setChatOpen((current) => !current)}
                    className={`w-10 h-10 flex items-center justify-center rounded-lg transition-colors cursor-pointer ${
                        chatOpen
                            ? "bg-(--hover-bg) text-(--accent)"
                            : "bg-(--bg-secondary) hover:bg-(--hover-bg) hover:text-(--accent)"
                    }`}
                >
                    <i className="ki-duotone ki-message-text-2 text-xl">
                        <span className="path1"></span>
                        <span className="path2"></span>
                        <span className="path3"></span>
                    </i>
                </button>
            </div>
        </div>
    );
}