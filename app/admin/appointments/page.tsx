import { redirect } from "next/navigation";
import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import Appointment from "@/models/Appointment";
import { updateAppointmentStatus } from "@/actions/appointment";

export default async function AppointmentsPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (user.role !== "admin") redirect("/");

  const { status } = await searchParams;
  const activeStatus = status || "all";

  await connectDB();
  const appointments = await Appointment.find({}).sort({ createdAt: -1 }).lean();

  const total = appointments.length;
  const pending = appointments.filter((a: any) => a.status === "pending").length;
  const accepted = appointments.filter((a: any) => a.status === "confirmed").length;
  const completed = appointments.filter((a: any) => a.status === "completed").length;
  const rejected = appointments.filter((a: any) => a.status === "cancelled").length;

  const filtered = activeStatus === "all"
    ? appointments
    : appointments.filter((a: any) => a.status === activeStatus);

  const pill = (value: string, label: string, count: number) => {
    const isActive = activeStatus === value;
    return (
      <Link
        href={`/admin/appointments?status=${value}`}
        className={`px-3 py-1.5 rounded-full text-xs font-bold ${isActive ? "bg-teal-400 text-slate-950" : "bg-slate-800 text-slate-300 border border-slate-700"}`}
      >
        {label} ({count})
      </Link>
    );
  };

  const getBadge = (s: string) => {
    if (s === "pending") return "bg-yellow-400 text-slate-950";
    if (s === "confirmed") return "bg-teal-400 text-slate-950";
    if (s === "completed") return "bg-green-400 text-slate-950";
    return "bg-red-500 text-white";
  };

  const getLabel = (s: string) => {
    if (s === "pending") return "WAITING FOR REVIEW";
    if (s === "confirmed") return "ACCEPTED";
    if (s === "completed") return "COMPLETED";
    return "REJECTED";
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-white">Appointments ({filtered.length})</h1>
      <p className="text-slate-400 text-sm mt-1">Manage all appointments.</p>

      <div className="flex gap-2 flex-wrap items-center mt-6">
        {pill("all", "All", total)}
        {pill("pending", "Pending", pending)}
        {pill("confirmed", "Accepted", accepted)}
        {pill("completed", "Completed", completed)}
        {pill("cancelled", "Rejected", rejected)}
      </div>

      <div className="grid gap-4 mt-4">
        {filtered.length === 0 && <p className="text-slate-400">No {activeStatus === "all" ? "" : activeStatus} appointments found.</p>}
        {filtered.map((a: any) => (
          <div key={a._id.toString()} className="bg-slate-800 rounded-2xl p-5 border border-slate-700 flex flex-col sm:flex-row justify-between gap-4">
            <div>
              <p className="font-bold text-white">{a.patientName} - {a.doctorName}</p>
              <p className="text-slate-400 text-sm mt-1">{a.date} at {a.time} - {a.specialty}</p>
              <p className="text-slate-300 text-sm mt-2 bg-slate-900 p-3 rounded-lg">Reason: {a.reason || "No reason given"}</p>
              <span className={`inline-block text-xs font-bold px-2.5 py-1 rounded-full mt-3 ${getBadge(a.status)}`}>
                {getLabel(a.status)}
              </span>
            </div>
            <div className="flex gap-2 items-start shrink-0">
              {a.status === "pending" && (
                <>
                  <form action={updateAppointmentStatus}>
                    <input type="hidden" name="id" value={a._id.toString()} />
                    <input type="hidden" name="status" value="confirmed" />
                    <button className="bg-teal-400 text-slate-950 font-bold px-4 py-2 rounded-lg text-sm">Accept</button>
                  </form>
                  <form action={updateAppointmentStatus}>
                    <input type="hidden" name="id" value={a._id.toString()} />
                    <input type="hidden" name="status" value="cancelled" />
                    <button className="bg-red-500 text-white font-bold px-4 py-2 rounded-lg text-sm">Reject</button>
                  </form>
                </>
              )}
              {a.status === "confirmed" && (
                <>
                  <form action={updateAppointmentStatus}>
                    <input type="hidden" name="id" value={a._id.toString()} />
                    <input type="hidden" name="status" value="completed" />
                    <button className="bg-green-400 text-slate-950 font-bold px-4 py-2 rounded-lg text-sm">Mark as Done</button>
                  </form>
                  <form action={updateAppointmentStatus}>
                    <input type="hidden" name="id" value={a._id.toString()} />
                    <input type="hidden" name="status" value="cancelled" />
                    <button className="bg-red-500 text-white font-bold px-4 py-2 rounded-lg text-sm">Reject</button>
                  </form>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}