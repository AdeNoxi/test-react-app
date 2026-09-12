import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../src/components/sidebar.jsx";
import Topbar from "../src/components/topbar.jsx";
import KpiCard from "../src/components/KpiCard.jsx";
import ChatPanel from "../src/components/chatpanel.jsx";
import InviteModal from "../src/components/InviteModal.jsx";
import CreateAppModal from "../src/components/CreateAppModal.jsx";

export default function Layout({ children }) {
    const [secondSidebarOpen, setSecondSidebarOpen] = useState(true);
    const [chatOpen, setChatOpen] = useState(false);
    const [inviteOpen, setInviteOpen] = useState(false);
    const [createAppOpen, setCreateAppOpen] = useState(false);

    return (
        <div className="flex h-screen bg-(--bg-primary) text-(--text-primary)">

            <aside
                className={`bg-(--bg-primary) shrink-0
                    transition-all duration-300 ease-in-out
                    ${secondSidebarOpen ? "w-104" : "w-24"}`}
            >
                <Sidebar
                    secondSidebarOpen={secondSidebarOpen}
                    setSecondSidebarOpen={setSecondSidebarOpen}
                />
            </aside>

            <div className="flex flex-1 min-w-0 flex-col">
                <header className="h-14 bg-(--bg-primary) py-11 border-b border-(--border-primary)">
                    <Topbar chatOpen={chatOpen} setChatOpen={setChatOpen}
                        inviteOpen={inviteOpen} setInviteOpen={setInviteOpen}
                        createAppOpen={createAppOpen} setCreateAppOpen={setCreateAppOpen}/>
                    <InviteModal
                        open={inviteOpen}
                        onClose={() => setInviteOpen(false)}
                    />
                    <CreateAppModal
                        open={createAppOpen}
                        onClose={() => setCreateAppOpen(false)}
                    />
                </header>

                <main className="flex-1 overflow-y-auto p-6">
                    <Outlet context={{ setInviteOpen }}/>
                </main>
            </div>

            <ChatPanel
                open={chatOpen}
                onClose={() => setChatOpen(false)}
            />

        </div>
    );
}