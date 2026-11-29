import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";

export async function GET() {
  await connectDB();
  const dbDoctors = await User.find({ role: "doctor" }).sort({ createdAt: -1 }).lean();

  const doctors = dbDoctors.map((d: any) => ({
    id: d._id.toString(),
    name: d.name,
    specialty: d.specialty || "General Practitioner",
    image: d.image || "",
    experience: d.experience || "",
    bio: d.bio || "",
    about: d.bio || "",
    email: d.email,
    next: "Available Today",
  }));

  return NextResponse.json(doctors);
}