import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import Appointment from "@/models/Appointment";
import User from "@/models/User";
import { DeleteUserButton, ViewDoctorButton, EditDoctorButton } from "../components/AdminActions";
import DoctorSearch from "./DoctorSearch";

export default async function DoctorsPage({ searchParams }: { searchParams: Promise<{ q?: string; specialty?: string }> }) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (user.role !== "admin") redirect("/");
  const { q, specialty } = await searchParams;
  const query = (q || "").toLowerCase();
  const spec = specialty || "All";

  await connectDB();
  const appointments = await Appointment.find({}).lean();
  const allUsers = await User.find({}).sort({ createdAt: -1 }).lean();
  let dbDoctors: any[] = allUsers.filter((u: any) => u.role === "doctor");

  if (query) dbDoctors = dbDoctors.filter((d: any) => d.name.toLowerCase().includes(query) || d.email.toLowerCase().includes(query));
  if (spec !== "All") dbDoctors = dbDoctors.filter((d: any) => (d.specialty || "Doctor") === spec);

  const specialties = ["All", ...new Set(allUsers.filter((u: any) => u.role === "doctor").map((d: any) => d.specialty || "Doctor"))];

  return (
    <div>
      <h1 className="text-3xl font-bold text-white">Doctors ({dbDoctors.length})</h1>
      <p className="text-slate-400 text-sm mt-1">Search and manage all doctors.</p>
      <DoctorSearch specialties={specialties} />
      <div className="grid gap-4 mt-6">
        {dbDoctors.length === 0 && <p className="text-slate-400">No doctor found for "{q}".</p>}
        {dbDoctors.map((d: any) => {
          const count = appointments.filter((a: any) => a.doctorName === d.name || a.doctorId === d._id.toString()).length;
          return (
            <div key={d._id.toString()} className="bg-slate-800 rounded-2xl p-5 border border-slate-700 flex justify-between gap-4">
              <div><p className="font-bold text-white">{d.name}</p><p className="text-slate-400 text-sm">{d.email} • {d.specialty || "Doctor"}</p><p className="text-slate-500 text-xs mt-1">{count} appointments</p></div>
              <div className="flex gap-2 items-start shrink-0">
                <ViewDoctorButton doctor={JSON.parse(JSON.stringify(d))} apptCount={count} />
                <EditDoctorButton doctor={JSON.parse(JSON.stringify(d))} />
                <DeleteUserButton id={d._id.toString()} name={d.name} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}