import Link from "next/link";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-slate-950">
      <aside className="w-64 hidden md:flex flex-col bg-slate-900 border-r border-slate-800 p-6 sticky top-0 h-screen">
        <h1 className="text-2xl font-bold text-teal-400">MedCare Admin</h1>
        <p className="text-sm text-slate-400 mt-1">Admin Panel</p>
        <nav className="flex flex-col gap-2 mt-8">
          <Link href="/admin" className="px-4 py-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-white">Overview</Link>
          <Link href="/admin/doctors" className="px-4 py-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-white">Doctors</Link>
          <Link href="/admin/add-doctor" className="px-4 py-3 rounded-lg bg-teal-400 text-slate-950 font-bold hover:bg-teal-300">+ Add Doctor</Link>
          <Link href="/admin/appointments" className="px-4 py-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-white">Appointments</Link>
          <Link href="/admin/patients" className="px-4 py-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-white">Patients</Link>
          <Link href="/" className="px-4 py-3 rounded-lg text-slate-400 hover:text-white mt-4">Back to Site</Link>
        </nav>
      </aside>
      <main className="flex-1 p-5 md:p-10 max-w-6xl mx-auto w-full">
        {children}
      </main>
    </div>
  );
}