import MembersTable from '../components/MembersTable';
import SalesProcessingCard from '../components/SalesProcessingCard';

export default function Home() {
  return (
    <div className="flex flex-col pb-10">
      
      {/* Row 1 */}
      <div className="mt-6.5 px-3.25">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          <div className="xl:col-span-4">
            <SalesProcessingCard />
          </div>
          <div className="xl:col-span-8">
            <MembersTable />
          </div>
        </div>
      </div>

      {/* Row 2 */}
      <div className="mt-6.5 px-3.25">
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="flex flex-col gap-6">
            <div className="bg-(--bg-primary) rounded-2xl shadow-sm border border-(--border-primary) flex-1 p-6 text-center text-(--text-secondary) flex items-center justify-center">
              کارت ۱ (بالا)
            </div>
            <div className="bg-(--bg-primary) rounded-2xl shadow-sm border border-(--border-primary) flex-1 p-6 text-center text-(--text-secondary) flex items-center justify-center">
              کارت ۲ (پایین)
            </div>
          </div>
          <div className="bg-(--bg-primary) rounded-2xl shadow-sm border border-(--border-primary) min-h-100 h-full"></div>
          <div className="bg-(--bg-primary) rounded-2xl shadow-sm border border-(--border-primary) min-h-100 h-full"></div>
        </div>
      </div>

      {/* Row 3 */}
      <div className="mt-6.5 px-3.25">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          <div className="xl:col-span-4">
            <div className="bg-(--bg-primary) rounded-2xl shadow-sm border border-(--border-primary) min-h-100 h-full"></div>
          </div>
          <div className="xl:col-span-8">
            <div className="bg-(--bg-primary) rounded-2xl shadow-sm border border-(--border-primary) min-h-100 h-full"></div>
          </div>
        </div>
      </div>

      {/* Row 4 */}
      <div className="mt-6.5 px-3.25">
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="bg-(--bg-primary) rounded-2xl shadow-sm border border-(--border-primary) min-h-100 h-full"></div>
          <div className="bg-(--bg-primary) rounded-2xl shadow-sm border border-(--border-primary) min-h-100 h-full"></div>
          <div className="bg-(--bg-primary) rounded-2xl shadow-sm border border-(--border-primary) min-h-100 h-full"></div>
        </div>
      </div>

      {/* Row 5 */}
      <div className="mt-6.5 px-3.25">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          <div className="xl:col-span-4">
            <div className="bg-(--bg-primary) rounded-2xl shadow-sm border border-(--border-primary) min-h-100 h-full"></div>
          </div>
          <div className="xl:col-span-8">
            <div className="bg-(--bg-primary) rounded-2xl shadow-sm border border-(--border-primary) min-h-100 h-full"></div>
          </div>
        </div>
      </div>

    </div>
  );
}