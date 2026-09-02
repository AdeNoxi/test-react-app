import KpiCard from "../components/KpiCard";

export default function Home() {
    return (
        <div className="home-grid">
            {/* Row 1 */}
            <div className="home-row home-row-two">
                <KpiCard />
                <DashboardCard />
            </div>

            {/* Row 2 */}
            <div className="home-row home-row-three">
                <div className="home-column">
                    <KpiCard />
                    <KpiCard />
                </div>
                <DashboardCard />
                <DashboardCard />
            </div>

            {/* Row 3 */}
            <div className="home-row home-row-two">
                <KpiCard />
                <DashboardCard />
            </div>

            {/* Row 4 */}
            <div className="home-row home-row-three">
                <DashboardCard />
                <DashboardCard />
                <DashboardCard />
            </div>

            {/* Row 5 */}
            <div className="home-row home-row-two">
                <KpiCard />
                <DashboardCard />
            </div>
        </div>
    );
}

function DashboardCard() {
    return <div className="dashboard-card"></div>;
}