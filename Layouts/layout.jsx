import { Outlet } from "react-router-dom";
import Sidebar from '../src/components/sidebar.jsx';
import Topbar from '../src/components/topbar.jsx';

export default function Layout() {
    return (
        <div className="min-h-screen flex flex-row bg-gray-100">
            <aside className="hidden lg:flex w-72 bg-white border-l">
                <Sidebar />
            </aside>
            <div className="flex-1 flex flex-col">
                <header className="h-16 bg-white border-b">
                    <Topbar />
                </header>
                <main className="p-6">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}