export default function ChatPanel({ open, onClose }) {
    return (
        <div
            className={`fixed left-6 bottom-6 w-96 h-500px z-60
                flex flex-col
                rounded-2xl
                bg-(--bg-primary)
                border border-(--border-primary)
                shadow-2xl
                origin-bottom-left
                transition-all duration-200 ease-out
                ${
                    open
                        ? "opacity-100 scale-100 translate-y-0 pointer-events-auto"
                        : "opacity-0 scale-95 translate-y-3 pointer-events-none"
                }`}
        >
            <div className="h-14 shrink-0 flex items-center justify-between px-4 border-b border-(--border-primary)">
                <div className="font-bold">
                    چت لحظه‌ای
                </div>

                <button
                    onClick={onClose}
                    className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-(--hover-bg) hover:text-(--accent) transition-colors cursor-pointer"
                >
                    <i className="ki-duotone ki-cross text-lg">
                        <span className="path1"></span>
                        <span className="path2"></span>
                    </i>
                </button>
            </div>

            <div className="flex-1 min-h-0 overflow-y-auto p-4">
                پیام‌ها...
            </div>

            <div className="p-3 border-t border-(--border-primary)">
                <div className="flex gap-2">
                    <input
                        type="text"
                        placeholder="پیام خود را بنویسید..."
                        className="flex-1 h-10 px-3 rounded-lg bg-(--bg-secondary) focus:outline-none"
                    />

                    <button
                        className="w-10 h-10 flex items-center justify-center rounded-lg bg-(--accent) text-white hover:bg-(--accent-hover) transition-colors cursor-pointer"
                    >
                        <i className="ki-duotone ki-send text-lg">
                            <span className="path1"></span>
                            <span className="path2"></span>
                        </i>
                    </button>
                </div>
            </div>
        </div>
    );
}