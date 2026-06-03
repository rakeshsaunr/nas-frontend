import { useState } from "react";

const programs = [
  {
    icon: "📡",
    title: "CCTV & Surveillance Internship",
    duration: "2–3 Months",
    stipend: "₹5,000 – ₹8,000/month",
    desc: "Learn to plan, install, and configure CCTV systems, DVR/NVR setups, and IP camera networks from experienced engineers.",
    skills: ["CCTV Systems", "DVR/NVR", "IP Cameras", "Site Survey"],
  },
  {
    icon: "🌐",
    title: "Networking & IT Infrastructure",
    duration: "2–3 Months",
    stipend: "₹5,000 – ₹8,000/month",
    desc: "Hands-on exposure to LAN/WAN setup, structured cabling, router/switch configuration, and WiFi deployment.",
    skills: ["LAN/WAN", "Cisco Switches", "Structured Cabling", "WiFi"],
  },
  {
    icon: "🏠",
    title: "Home & Building Automation",
    duration: "2–3 Months",
    stipend: "₹4,000 – ₹7,000/month",
    desc: "Explore smart home technologies, IoT integrations, access control, and EPABX systems in real project environments.",
    skills: ["IoT", "Home Automation", "Access Control", "EPABX"],
  },
  {
    icon: "💼",
    title: "Sales & Business Development",
    duration: "1–2 Months",
    stipend: "₹3,000 – ₹5,000 + Incentives",
    desc: "Develop B2B sales skills, assist in client meetings, product demos, and market research in the security solutions domain.",
    skills: ["B2B Sales", "Client Outreach", "Product Demo", "CRM"],
  },
];

const benefits = [
  "Certificate of Internship on successful completion",
  "Real-world project experience from Day 1",
  "Mentorship from 30+ year industry veterans",
  "Opportunity for Pre-Placement Offer (PPO)",
  "Letter of Recommendation for top performers",
  "Flexible working schedule for college students",
];

const eligibility = [
  "Students pursuing B.E./B.Tech in ECE, EEE, CS, or IT",
  "Diploma holders in Electronics, Networking, or IT",
  "Students from any background with a passion for technology",
  "Candidates in their 2nd, 3rd, or final year",
];

export default function Internship() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", college: "", program: "", year: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => { e.preventDefault(); setSubmitted(true); };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-red-700 via-red-600 to-orange-500 text-white py-20 px-6 overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-10 right-20 w-72 h-72 rounded-full bg-white blur-3xl" />
        </div>
        <div className="relative max-w-4xl mx-auto text-center">
          <p className="text-xs tracking-widest uppercase text-red-200 mb-4">Student Programs</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-5 leading-tight">
            Internship<br />
            <span className="text-orange-200">Program 2025</span>
          </h1>
          <p className="text-red-100 text-lg max-w-xl mx-auto leading-relaxed">
            Kickstart your career in security systems & IT with real-world experience, mentorship, and a monthly stipend.
          </p>
          <div className="flex flex-wrap gap-4 justify-center mt-8">
            <a href="#programs" className="px-7 py-3 bg-white text-red-700 rounded-xl font-semibold hover:bg-red-50 transition text-sm">Explore Programs</a>
            <a href="#apply" className="px-7 py-3 border border-white/40 rounded-xl text-white text-sm font-semibold hover:bg-white/10 transition">Apply Now</a>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-6 py-16 space-y-20">

        {/* Programs */}
        <section id="programs">
          <p className="text-xs tracking-widest uppercase text-gray-400 mb-2">Available Programs</p>
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Internship Tracks</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {programs.map((p) => (
              <div key={p.title} className="bg-white border border-gray-100 rounded-2xl p-7 hover:border-red-200 hover:shadow-sm transition group">
                <span className="text-3xl mb-4 block">{p.icon}</span>
                <h3 className="text-base font-bold text-gray-900 group-hover:text-red-600 transition mb-2">{p.title}</h3>
                <div className="flex gap-4 text-xs text-gray-500 mb-3">
                  <span>⏱ {p.duration}</span>
                  <span>💰 {p.stipend}</span>
                </div>
                <p className="text-sm text-gray-500 leading-relaxed mb-4">{p.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {p.skills.map((s) => (
                    <span key={s} className="text-xs px-2.5 py-1 bg-red-50 text-red-600 border border-red-100 rounded-full">{s}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Eligibility + Benefits */}
        <section className="grid md:grid-cols-2 gap-8">
          <div className="bg-white border border-gray-100 rounded-2xl p-7">
            <p className="text-xs tracking-widest uppercase text-gray-400 mb-4">Who Can Apply</p>
            <h3 className="text-lg font-bold text-gray-900 mb-5">Eligibility Criteria</h3>
            <ul className="space-y-3">
              {eligibility.map((e) => (
                <li key={e} className="flex items-start gap-3 text-sm text-gray-600">
                  <span className="text-red-500 mt-0.5 flex-shrink-0">✓</span>
                  {e}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-gradient-to-br from-red-600 to-orange-500 rounded-2xl p-7 text-white">
            <p className="text-xs tracking-widest uppercase text-red-200 mb-4">What You Get</p>
            <h3 className="text-lg font-bold mb-5">Internship Benefits</h3>
            <ul className="space-y-3">
              {benefits.map((b) => (
                <li key={b} className="flex items-start gap-3 text-sm text-red-100">
                  <span className="mt-0.5 flex-shrink-0">🎯</span>
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Application Form */}
        <section id="apply" className="bg-white border border-gray-100 rounded-2xl p-8 md:p-12">
          <p className="text-xs tracking-widest uppercase text-gray-400 mb-2">Get Started</p>
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Apply for Internship</h2>
          {submitted ? (
            <div className="bg-green-50 border border-green-200 text-green-700 rounded-2xl p-6 text-sm font-semibold">
              ✅ Application submitted! We'll contact you within 5 working days.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 gap-5">
              {[
                { label: "Full Name *", name: "name", type: "text", placeholder: "Your full name" },
                { label: "Email Address *", name: "email", type: "email", placeholder: "you@email.com" },
                { label: "Phone Number *", name: "phone", type: "tel", placeholder: "+91 98765 43210" },
                { label: "College / University *", name: "college", type: "text", placeholder: "Your college name" },
                { label: "Current Year *", name: "year", type: "text", placeholder: "e.g. 3rd Year B.Tech" },
              ].map((f) => (
                <div key={f.name} className={f.name === "college" || f.name === "year" ? "" : ""}>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">{f.label}</label>
                  <input name={f.name} type={f.type} value={form[f.name]} onChange={handleChange} required={f.label.endsWith("*")} placeholder={f.placeholder} className="w-full h-12 px-4 rounded-xl border border-gray-200 focus:border-red-400 outline-none text-sm transition" />
                </div>
              ))}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Preferred Program *</label>
                <select name="program" value={form.program} onChange={handleChange} required className="w-full h-12 px-4 rounded-xl border border-gray-200 focus:border-red-400 outline-none text-sm bg-white transition">
                  <option value="">Select a program</option>
                  {programs.map((p) => <option key={p.title} value={p.title}>{p.title}</option>)}
                </select>
              </div>
              <div className="sm:col-span-2">
                <button type="submit" className="w-full h-12 bg-gradient-to-r from-red-600 to-orange-500 text-white font-bold rounded-xl hover:opacity-90 transition text-sm">
                  Submit Application →
                </button>
              </div>
            </form>
          )}
        </section>
      </div>
    </div>
  );
}
