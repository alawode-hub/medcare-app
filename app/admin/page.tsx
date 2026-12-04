import { redirect } from "next/navigation";
import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import Appointment from "@/models/Appointment";
import User from "@/models/User";

export default async function AdminPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (user.role !== "admin") redirect("/");

  await connectDB();
  const appointments = await Appointment.find({}).lean();
  const allUsers = await User.find({}).lean();
  const dbDoctors: any[] = allUsers.filter((u: any) => u.role === "doctor");
  const patients: any[] = allUsers.filter((u: any) => u.role === "patient");

  const total = appointments.length;
  const pending = appointments.filter((a: any) => a.status === "pending").length;
  const accepted = appointments.filter((a: any) => a.status === "confirmed").length;
  const completed = appointments.filter((a: any) => a.status === "completed").length;
  const rejected = appointments.filter((a: any) => a.status === "cancelled").length;

  const card = "bg-slate-800 p-5 rounded-2xl border border-slate-700 block";

  return (
    <div>
      <p className="text-teal-400 text-sm font-bold tracking-widest">ADMIN DASHBOARD</p>
      <h1 className="text-3xl font-bold text-white mt-1">Welcome, {user.name}</h1>
      <p className="text-slate-400 text-sm mt-2">Overview of your hospital.</p>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
        <Link href="/admin/doctors" className={card}><p className="text-slate-400 text-sm">Total Doctors</p><p className="text-white text-3xl font-bold mt-1">{dbDoctors.length}</p><p className="text-teal-400 text-xs mt-2">View Doctors →</p></Link>
        <Link href="/admin/patients" className={card}><p className="text-slate-400 text-sm">Total Patients</p><p className="text-white text-3xl font-bold mt-1">{patients.length}</p><p className="text-teal-400 text-xs mt-2">View Patients →</p></Link>
        <Link href="/admin/appointments" className={card}><p className="text-slate-400 text-sm">Total Appointments</p><p className="text-white text-3xl font-bold mt-1">{total}</p><p className="text-teal-400 text-xs mt-2">View All →</p></Link>
        <Link href="/admin/appointments?status=pending" className={card}><p className="text-slate-400 text-sm">Pending</p><p className="text-yellow-300 text-3xl font-bold mt-1">{pending}</p></Link>
        <Link href="/admin/appointments?status=confirmed" className={card}><p className="text-slate-400 text-sm">Accepted</p><p className="text-teal-300 text-3xl font-bold mt-1">{accepted}</p></Link>
        <Link href="/admin/appointments?status=completed" className={card}><p className="text-slate-400 text-sm">Completed</p><p className="text-green-300 text-3xl font-bold mt-1">{completed}</p></Link>
        <Link href="/admin/appointments?status=cancelled" className={card}><p className="text-slate-400 text-sm">Rejected</p><p className="text-red-300 text-3xl font-bold mt-1">{rejected}</p></Link>
      </div>
    </div>
  );
}