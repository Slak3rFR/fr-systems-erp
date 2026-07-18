import { Outlet } from "react-router-dom";
import { useState } from "react";
import { Sidebar } from "../components/navigation/Sidebar.jsx";
import { Topbar } from "../components/navigation/Topbar.jsx";

export function AppLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-100 text-slate-950">
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
      <div className="min-h-screen lg:pl-72">
        <Topbar onOpenSidebar={() => setIsSidebarOpen(true)} />
        <main className="px-4 py-6 sm:px-6 lg:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
