"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

export default function DoctorSearch({ specialties }: { specialties: string[] }) {
  const router = useRouter();
  const params = useSearchParams();
  const [q, setQ] = useState(params.get("q") || "");
  const [specialty, setSpecialty] = useState(params.get("specialty") || "All");

  function apply() {
    router.push(`/admin/doctors?q=${encodeURIComponent(q)}&specialty=${encodeURIComponent(specialty)}`);
  }

  return (
    <div className="flex gap-3 mt-6 flex-col sm:flex-row">
      <input value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => e.key === "Enter" && apply()} placeholder="Search doctor by name or email..." className="flex-1 px-4 py-3 rounded-lg bg-slate-900 border border-slate-700 text-white outline-none focus:border-teal-400" />
      <select value={specialty} onChange={(e) => setSpecialty(e.target.value)} className="px-4 py-3 rounded-lg bg-slate-900 border border-slate-700 text-white">
        {specialties.map((s) => <option key={s} value={s}>{s}</option>)}
      </select>
      <button onClick={apply} className="px-6 py-3 rounded-lg bg-teal-400 text-slate-950 font-bold">Search</button>
    </div>
  );
}