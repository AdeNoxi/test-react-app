export default function KpiCard({title, value, icon}) {
    return (
        <div className="rounded-xl border border-(--border-primary) bg-(--bg-primary) p-5 shadow-sm">
            <div className="flex items-center justify-between">
                <div className="text-sm text-gray-500">
                    {title}
                </div>
                <div className="text-gray-400">
                    {icon}
                </div>
            </div>

            <div className="mt-3 text-2xl font-semilbold">
                {value}
            </div>
        </div>
    );
}