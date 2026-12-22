import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "../../lib/auth";
import { getMyAppointments } from "../../actions/appointment";
import AppointmentCard from "../components/AppointmentCard";
import CancelledSection from "./CancelledSection";
import AutoRefresh from "../components/AutoRefresh";

export default async function Dashboard({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (user.role === "admin") redirect("/admin");
  if (user.role === "doctor") redirect("/doctor");
  const { status } = await searchParams;
  const appointments = await getMyAppointments();
  const active = appointments.filter((a: any) => ["pending", "confirmed"].includes(a.status?.toLowerCase()));
  const pending = appointments.filter((a: any) => a.status?.toLowerCase() === "pending");
  const confirmed = appointments.filter((a: any) => a.status?.toLowerCase() === "confirmed");
  const completed = appointments.filter((a: any) => a.status?.toLowerCase() === "completed");
  const cancelled = appointments.filter((a: any) => a.status?.toLowerCase() === "cancelled");
  const nextAppt = active[0];
  const shown = status === "pending" ? pending : status === "confirmed" ? confirmed : status === "completed" ? completed : active;
  const shownTitle = status === "pending" ? "Pending Appointments" : status === "confirmed" ? "Accepted Appointments" : status === "completed" ? "Completed Appointments" : "Upcoming Appointments";
  const card = (s?: string) => `border rounded-2xl p-4 block hover:border-teal-400 hover:bg-slate-700 transition ${status === s || (!status && !s) ? "border-teal-400 bg-slate-700" : "bg-slate-800 border-slate-700"}`;
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-5 py-5 w-full">
      <AutoRefresh />
      <p className="text-teal-400 text-xs font-bold tracking-widest">MY APPOINTMENTS</p>
      <h1 className="text-2xl sm:text-3xl font-bold mt-1 text-white">Welcome, {user.name}</h1>
      <p className="text-slate-400 text-sm mt-1">Manage your appointments and stay on top of your care.</p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6">
        <Link href="/dashboard" className={card()}>
          <p className="text-slate-400 text-xs font-bold">TOTAL</p>
          <p className="text-2xl font-bold text-white mt-1">{appointments.length}</p>
        </Link>
        <Link href="/dashboard?status=pending" className={card("pending")}>
          <p className="text-slate-400 text-xs font-bold">PENDING</p>
          <p className="text-2xl font-bold text-yellow-400 mt-1">{pending.length}</p>
        </Link>
        <Link href="/dashboard?status=confirmed" className={card("confirmed")}>
          <p className="text-slate-400 text-xs font-bold">ACCEPTED</p>
          <p className="text-2xl font-bold text-teal-400 mt-1">{confirmed.length}</p>
        </Link>
        <Link href="/dashboard?status=completed" className={card("completed")}>
          <p className="text-slate-400 text-xs font-bold">COMPLETED</p>
          <p className="text-2xl font-bold text-green-400 mt-1">{completed.length}</p>
        </Link>
      </div>
      {nextAppt ? (
        <div className="bg-teal-400 rounded-2xl p-5 mt-6 flex flex-col sm:flex-row justify-between gap-4">
          <div>
            <p className="text-slate-900 text-xs font-bold tracking-widest">NEXT APPOINTMENT</p>
            <p className="text-slate-900 font-bold text-lg mt-1">{nextAppt.doctorName} - {nextAppt.specialty}</p>
            <p className="text-slate-800 text-sm mt-0.5">{nextAppt.date} at {nextAppt.time}</p>
            <p className="text-slate-800 text-xs mt-1">Status: {nextAppt.status}</p>
          </div>
          <Link href="/doctors" className="bg-slate-900 text-white font-bold text-sm px-5 py-3 rounded-xl text-center self-start sm:self-center shrink-0">Book Another</Link>
        </div>
      ) : (
        <div className="bg-slate-800 border border-slate-700 rounded-2xl p-5 mt-6 flex flex-col sm:flex-row justify-between gap-4 items-start sm:items-center">
          <div>
            <p className="font-bold text-white">No upcoming appointments</p>
            <p className="text-slate-400 text-sm mt-1">Book one from the Doctors page to get started.</p>
          </div>
          <Link href="/doctors" className="bg-teal-400 text-slate-900 font-bold px-5 py-2.5 rounded-lg text-sm shrink-0">Find a Doctor</Link>
        </div>
      )}
      <h2 className="text-white font-bold mt-6">{shownTitle} ({shown.length})</h2>
      {shown.length > 0 ? (
        <div className="grid md:grid-cols-2 gap-3 mt-3">
          {shown.map((a: any) => <AppointmentCard key={a._id} appt={a} />)}
        </div>
      ) : (
        <p className="text-slate-400 text-sm mt-3">No appointment for this side yet.</p>
      )}
      {!status && completed.length > 0 && (
        <>
          <h2 className="text-white font-bold mt-6">Past Appointments</h2>
          <div className="space-y-2 mt-3">
            {completed.map((a: any) => (
              <div key={a._id} className="bg-slate-800 rounded-xl px-4 py-3 flex items-center justify-between border border-slate-700">
                <div>
                  <p className="font-bold text-white text-sm">{a.doctorName} • {a.specialty}</p>
                  <p className="text-slate-400 text-xs mt-0.5">{a.date}, {a.time} • Completed</p>
                </div>
                <span className="bg-teal-400/20 text-teal-300 text-[11px] font-bold px-2.5 py-1 rounded-full shrink-0">Completed</span>
              </div>
            ))}
          </div>
        </>
      )}
      <CancelledSection cancelled={JSON.parse(JSON.stringify(cancelled))} />
    </div>
  );
}