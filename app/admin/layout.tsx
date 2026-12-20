"use client";
import { useState } from "react";
import AdminSidebar from "./components/AdminSidebar";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-slate-950 relative">
      <AdminSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 w-full min-w-0">
        <div className="p-5 md:p-10 pb-0 flex items-center gap-3">
          <button
            onClick={() => setSidebarOpen(true)}
            className="bg-slate-800 hover:bg-slate-700 text-white w-10 h-10 rounded-lg text-lg flex items-center justify-center"
          >
            ☰
          </button>
          <span className="text-slate-400 text-sm font-medium">Menu</span>
        </div>

        <main className="flex-1 p-5 md:p-10 pt-5 max-w-6xl mx-auto w-full">
          {children}
        </main>
      </div>
    </div>
  );
}