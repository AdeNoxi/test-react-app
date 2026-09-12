import { useOutletContext } from 'react-router-dom';
import MembersTable from '../components/MembersTable';
import InviteModal from '../components/InviteModal';
import SalesProcessingCard from '../components/SalesProcessingCard';
import MiniChartCard from '../components/MiniChartCard';
import Leaderboards from '../components/Leaderboards';
import TrendsList from '../components/TrendsList';
import ToDoCard from '../components/ToDoCard';
import AuthorsList from '../components/AuthorsList';
import AnnouncementsList from '../components/AnnouncementsList';
import TrendsChartList from '../components/TrendsChartList';
import LatestProducts from '../components/LatestProducts';

const pinkChartData = [
  { value: 40 }, { value: 35 }, { value: 30 }, { value: 35 }, 
  { value: 45 }, { value: 55 }, { value: 65 }
];

const blueChartData = [
  { value: 30 }, { value: 40 }, { value: 30 }, { value: 20 }, 
  { value: 25 }, { value: 40 }, { value: 50 }
];

export default function Home() {
  const { setInviteOpen } = useOutletContext();
  
  return (
    <div className="flex flex-col pb-10">
      
      {/* Row 1 */}
      <div className="mt-6.5 px-3.25">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          <div className="xl:col-span-4">
            <SalesProcessingCard />
          </div>
          <div className="xl:col-span-8">
            <MembersTable setInviteOpen={setInviteOpen} />
          </div>
        </div>
      </div>

      {/* Row 2 */}
      <div className="mt-6.5 px-3.25">
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-start">
          <div className="flex flex-col gap-6 h-full">
            <MiniChartCard 
              value="$۷۵۰" 
              label="درآمد هفتگی" 
              color="#F1416C"
              bgColor="bg-rose-50 dark:bg-rose-500/10" 
              icon="ki-element-11" 
              data={pinkChartData} 
            />
            <MiniChartCard 
              value="+۲۵۹" 
              label="فروش تقویمی" 
              color="#009EF7"
              bgColor="bg-blue-50 dark:bg-blue-500/10" 
              icon="ki-basket" 
              data={blueChartData} 
            />
          </div>
          <TrendsList />
          <Leaderboards />
        </div>
      </div>

      {/* Row 3 */}
      <div className="mt-6.5 px-3.25">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          <div className="xl:col-span-4">
            {/* کلاس اضافه‌ی کلاستر شده رو از روی خود ToDoCard برداشتم و دادم به دایو پدرش */}
            <ToDoCard />
          </div>
          <div className="xl:col-span-8">
            <MembersTable setInviteOpen={setInviteOpen} />
          </div>
        </div>
      </div>

      {/* Row 4 */}
      <div className="mt-6.5 px-3.25">
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <AuthorsList />
          <AnnouncementsList />
          <Leaderboards />
        </div>
      </div>

      {/* Row 5 */}
      <div className="mt-6.5 px-3.25">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          <div className="xl:col-span-4">
            <TrendsChartList />
          </div>
          <div className="xl:col-span-8">
            <LatestProducts />
          </div>
        </div>
      </div>

      {setInviteOpen && (
        <InviteModal onClose={() => setInviteOpen(false)} />
      )}

    </div>
  );
}