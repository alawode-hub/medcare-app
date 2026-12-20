"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function AdminSidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  const pathname = usePathname();

  const link = (href: string) => {
    const isActive = pathname === href;
    return `px-4 py-3 rounded-lg font-medium block ${
      isActive
        ? "bg-teal-400 text-slate-950 font-bold"
        : "bg-slate-800 hover:bg-slate-700 text-white"
    }`;
  };

  if (!open) return null;

  return (
    <>
      <div onClick={onClose} className="fixed inset-0 bg-black/60 z-40" />

      <aside className="fixed left-0 top-0 z-50 w-72 h-screen flex flex-col bg-slate-900 border-r border-slate-800 p-6">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-2xl font-bold text-teal-400">MedCare Admin</h1>
            <p className="text-sm text-slate-400 mt-1">Admin Panel</p>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white text-xl bg-slate-800 w-8 h-8 rounded-lg">
            ✕
          </button>
        </div>

        <nav className="flex flex-col gap-2 mt-8">
          <Link onClick={onClose} href="/admin" className={link("/admin")}>Overview</Link>
          <Link onClick={onClose} href="/admin/doctors" className={link("/admin/doctors")}>Doctors</Link>
          <Link onClick={onClose} href="/admin/add-doctor" className={link("/admin/add-doctor")}>+ Add Doctor</Link>
          <Link onClick={onClose} href="/admin/appointments" className={link("/admin/appointments")}>Appointments</Link>
          <Link onClick={onClose} href="/admin/patients" className={link("/admin/patients")}>Patients</Link>
          <Link href="/" className="px-4 py-3 rounded-lg text-slate-400 hover:text-white mt-4">Back to Site</Link>
        </nav>
      </aside>
    </>
  );
}