import { useEffect, useRef, useState } from "react";

export default function InviteModal({ open, onClose }) {
    const modalRef = useRef(null);

    const [users, setUsers] = useState([
        {
            id: 1,
            name: "محمد احمدی",
            email: "mohammad@example.com",
            avatar: null,
            role: "مهمان",
        },
        {
            id: 2,
            name: "سارا رضایی",
            email: "sara@example.com",
            avatar: null,
            role: "مدیر",
        },
        {
            id: 3,
            name: "علی محمدی",
            email: "ali@example.com",
            avatar: null,
            role: "سایر",
        },
        {
            id: 4,
            name: "نگار کریمی",
            email: "negar@example.com",
            avatar: null,
            role: "مهمان",
        },
        {
            id: 5,
            name: "رضا حسینی",
            email: "reza@example.com",
            avatar: null,
            role: "مدیر",
        },
        {
            id: 6,
            name: "مریم احمدی",
            email: "maryam@example.com",
            avatar: null,
            role: "مهمان",
        },
    ]);

    useEffect(() => {
        function handleKeyDown(event) {
            if (event.key === "Escape") {
                onClose();
            }
        }

        if (open) {
            document.addEventListener("keydown", handleKeyDown);
        }

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [open, onClose]);

    function changeRole(id, role) {
        setUsers((current) =>
            current.map((user) =>
                user.id === id
                    ? { ...user, role }
                    : user
            )
        );
    }

    return (
        <div
            className={`
                fixed inset-0 z-100
                flex items-center justify-center
                p-6
                transition-all duration-200
                ${
                    open
                        ? "opacity-100 pointer-events-auto"
                        : "opacity-0 pointer-events-none"
                }
            `}
        >
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"
                onClick={onClose}
            />

            {/* Modal */}
            <div
                ref={modalRef}
                className={`
                    relative
                    w-full max-w-2xl
                    max-h-[90vh]
                    flex flex-col
                    rounded-2xl
                    bg-(--bg-primary)
                    border border-(--border-primary)
                    shadow-2xl
                    transition-all duration-200 ease-out
                    ${
                        open
                            ? "opacity-100 scale-100 translate-y-0"
                            : "opacity-0 scale-95 translate-y-2"
                    }
                `}
            >
                {/* Close */}
                <button
                    onClick={onClose}
                    className="
                        absolute top-5 left-5
                        w-9 h-9
                        flex items-center justify-center
                        rounded-lg
                        hover:bg-(--hover-bg)
                        hover:text-(--accent)
                        transition-colors
                        cursor-pointer
                        z-10
                    "
                >
                    <i className="ki-duotone ki-cross text-xl">
                        <span className="path1"></span>
                        <span className="path2"></span>
                    </i>
                </button>

                {/* Header */}
                <div className="shrink-0 px-8 pt-8">
                    <h2 className="text-xl font-bold">
                        دعوت از دوستان
                    </h2>

                    <p className="mt-3 text-sm leading-7 opacity-60">
                        اگر به اطلاعات بیشتری نیاز دارید، لطفن {" "} <a
                            href="#"
                            className="text-(--accent) hover:underline"
                        >
                            صفحه‌ی پرسش‌های رایج
                        </a> را بررسی کنید.
                    </p>
                </div>

                {/* Body */}
                <div className="px-8 pb-8">
                    {/* Gmail */}
                    <button
                        className="
                            w-full h-12 mt-6
                            flex items-center justify-center gap-3
                            rounded-lg
                            bg-(--accent-soft)
                            text-(--accent)
                            hover:bg-(--accent-soft-hover)
                            transition-colors
                            cursor-pointer
                            font-medium
                        "
                    >
                        <i className="ki-duotone ki-google text-xl">
                            <span className="path1"></span>
                            <span className="path2"></span>
                        </i>

                        دعوت از مخاطبان جیمیل
                    </button>

                    {/* Divider */}
                    <div className="flex items-center gap-2 my-6">
                        <div className="flex-1 h-px bg-(--border-primary)" />

                        <span className="text-xs opacity-50">
                            یا
                        </span>

                        <div className="flex-1 h-px bg-(--border-primary)" />
                    </div>

                    {/* Email */}
                    <div>
                        <label className="block mb-2 text-sm font-medium">
                            دعوت با ایمیل
                        </label>

                        <div className="flex gap-2">
                            <input
                                type="email"
                                placeholder="ایمیل را وارد کنید..."
                                className="
                                    flex-1 h-11 px-4
                                    rounded-lg
                                    bg-(--bg-secondary)
                                    border border-transparent
                                    focus:border-(--accent)
                                    focus:outline-none
                                    transition-colors
                                "
                            />

                            <button
                                className="
                                    h-11 px-5
                                    rounded-lg
                                    bg-(--accent)
                                    text-white
                                    hover:bg-(--accent-hover)
                                    transition-colors
                                    cursor-pointer
                                "
                            >
                                دعوت
                            </button>
                        </div>
                    </div>

                    {/* Invited Users */}
                    <div className="mt-6">
                        <div className="mb-3 text-sm font-medium">
                            کاربران دعوت‌شده
                        </div>

                        <div className="max-h-52 overflow-y-auto overscroll-contain pr-1">
                            <div className="space-y-1">
                                {users.map((user) => (
                                    <div
                                        key={user.id}
                                        className="
                                            flex items-center
                                            gap-3
                                            px-3 py-3
                                            rounded-lg
                                            hover:bg-(--hover-bg)
                                            transition-colors
                                        "
                                    >
                                        {/* Avatar */}
                                        <div className="w-10 h-10 shrink-0 rounded-full overflow-hidden bg-(--bg-secondary) flex items-center justify-center">
                                            {user.avatar ? (
                                                <img
                                                    src={user.avatar}
                                                    alt={user.name}
                                                    className="w-full h-full object-cover"
                                                />
                                            ) : (
                                                <i className="ki-duotone ki-profile-user text-lg opacity-50">
                                                    <span className="path1"></span>
                                                    <span className="path2"></span>
                                                </i>
                                            )}
                                        </div>

                                        {/* User Info */}
                                        <div className="flex-1 min-w-0">
                                            <div className="text-sm font-medium truncate">
                                                {user.name}
                                            </div>

                                            <div className="mt-1 text-xs opacity-50 truncate">
                                                {user.email}
                                            </div>
                                        </div>

                                        {/* Role */}
                                        <select
                                            value={user.role}
                                            onChange={(event) =>
                                                changeRole(
                                                    user.id,
                                                    event.target.value
                                                )
                                            }
                                            className="
                                                shrink-0
                                                h-9
                                                px-3
                                                rounded-lg
                                                bg-(--bg-secondary)
                                                border-none
                                                text-sm
                                                cursor-pointer
                                                focus:outline-none
                                            "
                                        >
                                            <option value="مهمان">
                                                مهمان
                                            </option>

                                            <option value="مدیر">
                                                مدیر
                                            </option>

                                            <option value="سایر">
                                                سایر
                                            </option>
                                        </select>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}