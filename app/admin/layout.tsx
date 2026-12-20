"use client";
import { useState } from "react";
import AdminSidebar from "./components/AdminSidebar";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="flex min-h-screen bg-slate-950">
      {sidebarOpen && <AdminSidebar />}

      <div className="flex-1 w-full min-w-0">
        <div className="p-5 md:p-10 pb-0">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="bg-slate-800 hover:bg-slate-700 text-white font-bold px-4 py-2.5 rounded-lg text-sm"
          >
            {sidebarOpen ? "✕ Hide Menu" : "☰ Show Menu"}
          </button>
        </div>

        <main className="flex-1 p-5 md:p-10 pt-5 max-w-6xl mx-auto w-full">
          {children}
        </main>
      </div>
    </div>
  );
}