"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Stethoscope, Smile, HeartPulse, Sparkles, Baby, Heart, Search, CalendarCheck, Clock, BadgeCheck, Calendar, Users, ArrowRight } from "lucide-react";
import DoctorCard from "./components/DoctorCard";

const specialties = [
  { title: "General Practitioner", desc: "Check-ups and everyday care", Icon: Stethoscope },
  { title: "Dentist", desc: "Cleanings, fillings and braces", Icon: Smile },
  { title: "Cardiologist", desc: "Heart health and blood pressure", Icon: HeartPulse },
  { title: "Dermatologist", desc: "Skin, hair and nails", Icon: Sparkles },
  { title: "Pediatrician", desc: "Care for babies and children", Icon: Baby },
  { title: "Gynecologist", desc: "Women's health and pregnancy", Icon: Heart },
];

function clean(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]/g, "");
}

export default function Home() {
  const [search, setSearch] = useState("");
  const [specialty, setSpecialty] = useState("All specialties");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [doctors, setDoctors] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/me").then((r) => r.json()).then((d) => setIsLoggedIn(d.loggedIn)).catch(() => setIsLoggedIn(false));
    fetch("/api/doctors").then((r) => r.json()).then((d) => setDoctors(Array.isArray(d) ? d : [])).catch(() => setDoctors([])).finally(() => setLoading(false));
  }, []);

  const doctorsLink = "/doctors";
  const isSearching = search !== "" || specialty !== "All specialties";
  const filtered = doctors.filter((d) => {
    const matchName = clean(d.name).includes(clean(search));
    const matchSpecialty = specialty === "All specialties" || d.specialty === specialty;
    return matchName && matchSpecialty;
  });

  return (
    <div className="bg-slate-900 min-h-screen">
      <div className="max-w-6xl mx-auto px-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-8 md:py-12">
          <div>
            <p className="text-teal-400 text-xs sm:text-sm font-bold tracking-widest">ONLINE CLINIC APPOINTMENTS</p>
            <h1 className="text-3xl sm:text-5xl font-bold mt-3 leading-tight text-white">Quality Healthcare,<br />Made Simple</h1>
            <p className="text-slate-400 mt-4 text-sm sm:text-base">Find a trusted doctor, see real open times and book your visit in under a minute. No phone calls and no waiting on hold.</p>
            <div className="flex flex-col sm:flex-row gap-3 mt-6">
              <Link href={doctorsLink} className="bg-teal-400 text-slate-900 font-bold px-5 py-3 rounded-lg text-sm text-center flex items-center justify-center gap-1">Find a Doctor <ArrowRight size={16} /></Link>
              <a href="#how-it-works" className="bg-slate-800 px-5 py-3 rounded-lg text-sm font-bold border border-slate-700 text-white text-center">How it works</a>
            </div>
          </div>
          <div className="bg-slate-800 rounded-2xl p-5 border border-slate-700">
            <p className="font-bold text-white">Open soon</p>
            <p className="text-slate-400 text-sm">The next free appointment with each doctor</p>
            <div className="mt-4 space-y-3">
              {loading ? (
                <>
                  <div className="bg-slate-900 p-3 rounded-xl h-14 animate-pulse" />
                  <div className="bg-slate-900 p-3 rounded-xl h-14 animate-pulse" />
                  <div className="bg-slate-900 p-3 rounded-xl h-14 animate-pulse" />
                </>
              ) : doctors.slice(0, 3).map((d) => (
                <div key={d.id} className="flex justify-between items-center gap-3 bg-slate-900 p-3 rounded-xl">
                  <span className="text-sm font-bold text-white">{d.name}<br /><span className="text-slate-400 text-xs font-normal">{d.specialty}</span></span>
                  <span className="text-teal-400 text-xs font-bold shrink-0">{d.next}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-slate-800 rounded-2xl p-3 flex flex-col sm:flex-row gap-3 border border-slate-700">
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name " className="flex-1 bg-slate-900 p-3 rounded-lg outline-none text-sm text-white" />
          <select value={specialty} onChange={(e) => setSpecialty(e.target.value)} className="bg-slate-900 p-3 rounded-lg text-sm text-white">
            <option>All specialties</option>
            <option>General Practitioner</option>
            <option>Dentist</option>
            <option>Cardiologist</option>
            <option>Dermatologist</option>
            <option>Pediatrician</option>
            <option>Gynecologist</option>
          </select>
        </div>

        {isSearching ? (
          <div className="py-10">
            <p className="text-teal-400 text-sm font-bold tracking-widest">SEARCH RESULT</p>
            <h2 className="text-2xl font-bold mt-1 text-white">{filtered.length} doctor(s) found</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
              {filtered.map((d) => <DoctorCard key={d.id} doctor={d} />)}
            </div>
            {filtered.length === 0 && !loading && <p className="text-slate-400 mt-4">No doctor found for &quot;{search}&quot;. Try just first name like adisa.</p>}
            <button onClick={() => { setSearch(""); setSpecialty("All specialties"); }} className="bg-slate-800 text-white px-4 py-2 rounded-lg text-sm mt-6">Clear search</button>
          </div>
        ) : (
          <>
            <div className="py-12">
              <p className="text-teal-400 text-sm font-bold tracking-widest">POPULAR SPECIALTIES</p>
              <h2 className="text-2xl font-bold mt-1 text-white">Who do you need to see?</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
                {specialties.map(({ title, desc, Icon }) => {
                  const count = doctors.filter((d) => d.specialty === title).length;
                  return (
                    <button key={title} onClick={() => setSpecialty(title)} className="bg-slate-800 p-5 rounded-2xl border border-slate-700 text-left hover:border-teal-400/50 transition">
                      <span className="bg-teal-400 text-slate-900 w-9 h-9 flex items-center justify-center rounded-lg"><Icon size={19} strokeWidth={2.2} /></span>
                      <p className="font-bold mt-3 text-white">{title}</p><p className="text-slate-400 text-sm">{desc}</p><p className="text-slate-400 text-xs mt-2">{loading ? "Loading..." : `${count} doctor${count === 1 ? "" : "s"}`}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pb-10">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
                <div>
                  <p className="text-teal-400 text-sm font-bold tracking-widest">FEATURED DOCTORS</p>
                  <h2 className="text-2xl font-bold mt-1 text-white">Experienced and ready to help</h2>
                </div>
                <Link href={doctorsLink} className="text-sm text-teal-400 font-bold shrink-0 flex items-center gap-1">See all doctors <ArrowRight size={15} /></Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
                {loading ? (
                  <>
                    <div className="bg-slate-800 rounded-2xl h-64 animate-pulse border border-slate-700" />
                    <div className="bg-slate-800 rounded-2xl h-64 animate-pulse border border-slate-700" />
                    <div className="bg-slate-800 rounded-2xl h-64 animate-pulse border border-slate-700" />
                  </>
                ) : doctors.map((d) => <DoctorCard key={d.id} doctor={d} />)}
              </div>
            </div>

            <div id="how-it-works" className="py-12">
              <p className="text-teal-400 text-sm font-bold tracking-widest">HOW IT WORKS</p>
              <h2 className="text-2xl font-bold mt-1 text-white">Three steps to your appointment</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
                <div className="bg-slate-800 p-5 rounded-2xl border border-slate-700">
                  <span className="bg-teal-400 text-slate-900 w-10 h-10 flex items-center justify-center rounded-lg"><Search size={20} /></span>
                  <p className="text-teal-400 text-xs font-bold mt-4">STEP 1</p>
                  <p className="font-bold mt-1 text-white text-lg">Find a doctor</p>
                  <p className="text-slate-400 text-sm mt-1">Search by name or browse by specialty to find the right doctor for you.</p>
                </div>
                <div className="bg-slate-800 p-5 rounded-2xl border border-slate-700">
                  <span className="bg-teal-400 text-slate-900 w-10 h-10 flex items-center justify-center rounded-lg"><CalendarCheck size={20} /></span>
                  <p className="text-teal-400 text-xs font-bold mt-4">STEP 2</p>
                  <p className="font-bold mt-1 text-white text-lg">Book an appointment</p>
                  <p className="text-slate-400 text-sm mt-1">Pick an open date and time, add a short reason and confirm.</p>
                </div>
                <div className="bg-slate-800 p-5 rounded-2xl border border-slate-700">
                  <span className="bg-teal-400 text-slate-900 w-10 h-10 flex items-center justify-center rounded-lg"><Stethoscope size={20} /></span>
                  <p className="text-teal-400 text-xs font-bold mt-4">STEP 3</p>
                  <p className="font-bold mt-1 text-white text-lg">Visit your doctor</p>
                  <p className="text-slate-400 text-sm mt-1">Turn up at your time. Your appointment stays on your dashboard.</p>
                </div>
              </div>
            </div>

            <div className="pb-12">
              <p className="text-teal-400 text-sm font-bold tracking-widest">WHY MEDCARE</p>
              <h2 className="text-2xl font-bold mt-1 text-white">Booking a doctor should not be a chore</h2>
              <p className="text-slate-400 text-sm mt-2">We show only real open times, so the slot you pick is the slot you get. Manage every visit from one place and cancel when plans change.</p>
              <div className="bg-teal-400/10 border border-teal-400/20 rounded-2xl p-5 mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-slate-800 p-5 rounded-2xl border border-slate-700">
                  <span className="bg-teal-400 text-slate-900 w-9 h-9 flex items-center justify-center rounded-lg"><Clock size={18} /></span>
                  <p className="font-bold mt-3 text-white">Real open times</p>
                  <p className="text-slate-400 text-sm mt-1">Booked slots disappear instantly, so nobody is double-booked.</p>
                </div>
                <div className="bg-slate-800 p-5 rounded-2xl border border-slate-700">
                  <span className="bg-teal-400 text-slate-900 w-9 h-9 flex items-center justify-center rounded-lg"><BadgeCheck size={18} /></span>
                  <p className="font-bold mt-3 text-white">Verified doctors</p>
                  <p className="text-slate-400 text-sm mt-1">Every doctor profile lists their qualifications and experience.</p>
                </div>
                <div className="bg-slate-800 p-5 rounded-2xl border border-slate-700">
                  <span className="bg-teal-400 text-slate-900 w-9 h-9 flex items-center justify-center rounded-lg"><Calendar size={18} /></span>
                  <p className="font-bold mt-3 text-white">Easy to manage</p>
                  <p className="text-slate-400 text-sm mt-1">See upcoming visits and cancel in one tap.</p>
                </div>
                <div className="bg-slate-800 p-5 rounded-2xl border border-slate-700">
                  <span className="bg-teal-400 text-slate-900 w-9 h-9 flex items-center justify-center rounded-lg"><Users size={18} /></span>
                  <p className="font-bold mt-3 text-white">Made for everyone</p>
                  <p className="text-slate-400 text-sm mt-1">Patients, doctors and clinic admins each get a simple dashboard.</p>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}