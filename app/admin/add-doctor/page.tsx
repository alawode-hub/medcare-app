import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import AddDoctorForm from "../components/AddDoctorForm";

export default async function AddDoctorPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (user.role !== "admin") redirect("/");
  return (
    <div>
      <h1 className="text-3xl font-bold text-white">Add New Doctor</h1>
      <p className="text-slate-400 text-sm mt-1">Fill the form to create a doctor account.</p>
      <div className="mt-6"><AddDoctorForm /></div>
    </div>
  );
}