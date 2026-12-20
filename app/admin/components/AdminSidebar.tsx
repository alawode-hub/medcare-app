
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function AdminSidebar({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const pathname = usePathname();

  const link = (href: string) => {
    const isActive =
      href === "/admin"
        ? pathname === "/admin"
        : pathname === href;

    return `px-4 py-3 rounded-lg font-medium block transition-colors ${
      isActive
        ? "bg-teal-400 text-slate-950 font-bold"
        : "bg-slate-800 hover:bg-slate-700 text-white"
    }`;
  };

  return (
    <>
      {open && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black/60 z-40 md:hidden"
        />
      )}

      <aside
        className={`fixed md:sticky top-0 left-0 z-50 h-screen shrink-0
        bg-slate-900 border-r border-slate-800
        overflow-hidden box-border
        transition-[transform,width,padding] duration-300 ease-in-out
        ${
          open
            ? "translate-x-0 w-72 p-6 md:w-72"
            : "-translate-x-full w-72 p-6 md:translate-x-0 md:w-0 md:p-0 md:border-0"
        }`}
      >
        <div className="w-60 min-w-[15rem]">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-2xl font-bold text-teal-400">
                MedCare Admin
              </h1>
              <p className="text-sm text-slate-400 mt-1">
                Admin Panel
              </p>
            </div>

            <button
              onClick={onClose}
              aria-label="Close sidebar"
              className="md:hidden text-slate-400 hover:text-white
              text-xl bg-slate-800 w-8 h-8 rounded-lg"
            >
              ✕
            </button>
          </div>

          <nav className="flex flex-col gap-2 mt-8">
            <Link onClick={onClose} href="/admin" className={link("/admin")}>
              Overview
            </Link>

            <Link
              onClick={onClose}
              href="/admin/doctors"
              className={link("/admin/doctors")}
            >
              Doctors
            </Link>

            <Link
              onClick={onClose}
              href="/admin/add-doctor"
              className={link("/admin/add-doctor")}
            >
              + Add Doctor
            </Link>

            <Link
              onClick={onClose}
              href="/admin/appointments"
              className={link("/admin/appointments")}
            >
              Appointments
            </Link>

            <Link
              onClick={onClose}
              href="/admin/patients"
              className={link("/admin/patients")}
            >
              Patients
            </Link>

            <Link
              onClick={onClose}
              href="/"
              className="px-4 py-3 rounded-lg text-slate-400
              hover:text-white mt-4"
            >
              Back to Site
            </Link>
          </nav>
        </div>
      </aside>
    </>
  );
}
