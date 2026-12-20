
"use client";

import { useState } from "react";
import AdminSidebar from "./components/AdminSidebar";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen((prev) => !prev);
  };

  return (
    <div className="flex min-h-screen bg-slate-950 relative">

      <AdminSidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="flex-1 min-w-0 transition-all duration-300">

        <div className="p-5 md:p-10 pb-0 flex items-center gap-3">

          <button
            onClick={toggleSidebar}
            aria-label={sidebarOpen ? "Hide menu" : "Show menu"}
            aria-expanded={sidebarOpen}
            className="bg-slate-800 hover:bg-slate-700
            text-white w-10 h-10 rounded-lg text-xl
            flex items-center justify-center transition-colors"
          >
            {sidebarOpen ? "✕" : "☰"}
          </button>

          <span className="text-slate-400 text-sm font-medium">
            {sidebarOpen ? "Hide Menu" : "Show Menu"}
          </span>

        </div>

        <main className="p-5 md:p-10 pt-5 max-w-6xl mx-auto w-full">
          {children}
        </main>

      </div>
    </div>
  );
}
