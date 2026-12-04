import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";
import Appointment from "@/models/Appointment";

export default async function PatientsPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (user.role !== "admin") redirect("/");

  await connectDB();
  const patients = await User.find({ role: "patient" }).sort({ createdAt: -1 }).lean();
  const appointments = await Appointment.find({}).lean();

  const getCount = (patientId: string) => {
    return appointments.filter((a: any) => a.patientId?.toString() === patientId.toString()).length;
  };

  const getLast = (patientId: string) => {
    const list = appointments.filter((a: any) => a.patientId?.toString() === patientId.toString()).sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    return list[0];
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-white">Patients ({patients.length})</h1>
      <p className="text-slate-400 text-sm mt-1">All registered patients on MedCare.</p>

      <div className="grid gap-4 mt-6">
        {patients.length === 0 && <p className="text-slate-400">No patients found yet.</p>}
        {patients.map((p: any) => {
          const last = getLast(p._id.toString());
          return (
            <div key={p._id.toString()} className="bg-slate-800 rounded-2xl p-5 border border-slate-700 flex flex-col sm:flex-row justify-between gap-4">
              <div>
                <p className="font-bold text-white">{p.name}</p>
                <p className="text-slate-400 text-sm mt-1">{p.email}</p>
                <p className="text-slate-400 text-sm">Phone: {p.phone || "Not provided"}</p>
                <p className="text-slate-400 text-sm">Joined: {new Date(p.createdAt).toLocaleDateString()}</p>
              </div>
              <div className="text-right shrink-0">
                <p className="text-sm text-slate-300">Appointments: <span className="font-bold text-white">{getCount(p._id.toString())}</span></p>
                {last ? (
                  <p className="text-xs text-slate-400 mt-1">Last: {last.doctorName} - {last.status}</p>
                ) : (
                  <p className="text-xs text-slate-400 mt-1">No appointments yet</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}