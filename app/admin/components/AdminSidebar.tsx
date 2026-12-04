"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function AdminSidebar() {
  const pathname = usePathname();

  const link = (href: string) => {
    const isActive = pathname === href;
    return `px-4 py-3 rounded-lg font-medium block ${
      isActive
        ? "bg-teal-400 text-slate-950 font-bold"
        : "bg-slate-800 hover:bg-slate-700 text-white"
    }`;
  };

  return (
    <aside className="w-64 hidden md:flex flex-col bg-slate-900 border-r border-slate-800 p-6 sticky top-0 h-screen">
      <h1 className="text-2xl font-bold text-teal-400">MedCare Admin</h1>
      <p className="text-sm text-slate-400 mt-1">Admin Panel</p>
      <nav className="flex flex-col gap-2 mt-8">
        <Link href="/admin" className={link("/admin")}>Overview</Link>
        <Link href="/admin/doctors" className={link("/admin/doctors")}>Doctors</Link>
        <Link href="/admin/add-doctor" className={link("/admin/add-doctor")}>+ Add Doctor</Link>
        <Link href="/admin/appointments" className={link("/admin/appointments")}>Appointments</Link>
        <Link href="/admin/patients" className={link("/admin/patients")}>Patients</Link>
        <Link href="/" className="px-4 py-3 rounded-lg text-slate-400 hover:text-white mt-4">Back to Site</Link>
      </nav>
    </aside>
  );
}