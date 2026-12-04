import AdminSidebar from "./components/AdminSidebar";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-slate-950">
      <AdminSidebar />
      <main className="flex-1 p-5 md:p-10 max-w-6xl mx-auto w-full">
        {children}
      </main>
    </div>
  );
}