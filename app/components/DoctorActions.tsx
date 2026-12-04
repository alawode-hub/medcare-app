"use client";
import { updateAppointmentStatus } from "@/actions/appointment";

export default function DoctorActions({ id, status }: { id: string; status: string }) {
  return (
    <div className="flex gap-2 items-start shrink-0">
      {status === "pending" && (
        <form action={updateAppointmentStatus}>
          <input type="hidden" name="id" value={id} />
          <input type="hidden" name="status" value="confirmed" />
          <button className="bg-teal-400 text-slate-900 font-bold px-4 py-2 rounded-lg text-sm">Accept</button>
        </form>
      )}

      {status === "confirmed" && (
        <form action={updateAppointmentStatus}>
          <input type="hidden" name="id" value={id} />
          <input type="hidden" name="status" value="completed" />
          <button className="bg-green-400 text-slate-900 font-bold px-4 py-2 rounded-lg text-sm">Mark Complete</button>
        </form>
      )}

      {status === "completed" && <p className="text-green-300 text-sm font-bold px-2 py-2">Done</p>}
    </div>
  );
}