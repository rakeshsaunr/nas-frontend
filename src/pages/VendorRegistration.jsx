import { useState } from "react";

const vendorCategories = [
  "Hardware & Equipment Suppliers",
  "Cable & Accessories Suppliers",
  "Software / Firmware Vendors",
  "Logistics & Courier Partners",
  "Installation Sub-Contractors",
  "Electrical / Civil Contractors",
  "IT Support & Managed Services",
  "Training & Certification Bodies",
];

const vendorBenefits = [
  { icon: "🤝", title: "Long-Term Partnerships", desc: "We value sustained relationships with vendors and look for multi-year engagements." },
  { icon: "💳", title: "Timely Payments", desc: "Structured payment cycles with clear terms, ensuring you get paid on time." },
  { icon: "📈", title: "Growing Volume", desc: "Our expanding project pipeline means increasing procurement volumes for our vendors." },
  { icon: "📋", title: "Clear Requirements", desc: "We provide detailed specifications and purchase orders so you always know what's needed." },
  { icon: "🔁", title: "Repeat Business", desc: "Approved vendors get first preference on repeat orders and new project requirements." },
  { icon: "🏅", title: "Preferred Vendor Status", desc: "Top-performing vendors get featured as preferred partners on our collaterals." },
];

const docs = [
  "GST Registration Certificate",
  "PAN Card (Business)",
  "Company Registration / Trade License",
  "Bank Account Details (Cancelled Cheque)",
  "MSME / Udyam Certificate (if applicable)",
  "ISO or Quality Certification (if any)",
];

export default function VendorRegistration() {
  const [form, setForm] = useState({
    name: "", company: "", email: "", phone: "", city: "", gst: "", pan: "", category: "", products: "", experience: ""
  });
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
          <p className="text-xs tracking-widest uppercase text-red-200 mb-4">Supply Chain</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-5 leading-tight">
            Vendor<br />
            <span className="text-orange-200">Registration</span>
          </h1>
          <p className="text-red-100 text-lg max-w-xl mx-auto leading-relaxed">
            Join our trusted vendor network and supply products or services to one of Madhya Pradesh's leading security & automation companies.
          </p>
          <div className="flex flex-wrap gap-4 justify-center mt-8">
            <a href="#register" className="px-7 py-3 bg-white text-red-700 rounded-xl font-semibold hover:bg-red-50 transition text-sm">Register as Vendor</a>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-6 py-16 space-y-20">

        {/* Benefits */}
        <section>
          <p className="text-xs tracking-widest uppercase text-gray-400 mb-2">Why Partner With Us</p>
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Vendor Benefits</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {vendorBenefits.map((b) => (
              <div key={b.title} className="bg-white border border-gray-100 rounded-2xl p-6 hover:border-red-200 hover:shadow-sm transition group">
                <span className="text-3xl mb-4 block">{b.icon}</span>
                <h3 className="text-sm font-bold text-gray-900 group-hover:text-red-600 transition mb-2">{b.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Vendor Categories + Required Docs */}
        <section className="grid md:grid-cols-2 gap-8">
          <div className="bg-white border border-gray-100 rounded-2xl p-7">
            <p className="text-xs tracking-widest uppercase text-gray-400 mb-4">Who We Work With</p>
            <h3 className="text-lg font-bold text-gray-900 mb-5">Vendor Categories</h3>
            <ul className="space-y-3">
              {vendorCategories.map((c) => (
                <li key={c} className="flex items-center gap-3 text-sm text-gray-600 border-b border-gray-50 pb-2.5 last:border-0">
                  <span className="text-red-500 flex-shrink-0">✓</span>
                  {c}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-gradient-to-br from-red-600 to-orange-500 rounded-2xl p-7 text-white">
            <p className="text-xs tracking-widest uppercase text-red-200 mb-4">Documents Required</p>
            <h3 className="text-lg font-bold mb-5">Required Documents</h3>
            <ul className="space-y-3">
              {docs.map((d) => (
                <li key={d} className="flex items-start gap-3 text-sm text-red-100">
                  <span className="mt-0.5 flex-shrink-0">📄</span>
                  {d}
                </li>
              ))}
            </ul>
            <p className="text-xs text-red-200 mt-5">* Documents can be shared after initial registration approval.</p>
          </div>
        </section>

        {/* Registration Form */}
        <section id="register" className="bg-white border border-gray-100 rounded-2xl p-8 md:p-12">
          <p className="text-xs tracking-widest uppercase text-gray-400 mb-2">Vendor Application</p>
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Register as a Vendor</h2>
          {submitted ? (
            <div className="bg-green-50 border border-green-200 text-green-700 rounded-2xl p-6 text-sm font-semibold">
              ✅ Your vendor registration is submitted! Our procurement team will review and contact you within 3–5 business days.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Contact Person *</label>
                <input name="name" value={form.name} onChange={handleChange} required placeholder="Your full name" className="w-full h-12 px-4 rounded-xl border border-gray-200 focus:border-red-400 outline-none text-sm transition" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Company / Business Name *</label>
                <input name="company" value={form.company} onChange={handleChange} required placeholder="Registered business name" className="w-full h-12 px-4 rounded-xl border border-gray-200 focus:border-red-400 outline-none text-sm transition" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address *</label>
                <input name="email" type="email" value={form.email} onChange={handleChange} required placeholder="you@company.com" className="w-full h-12 px-4 rounded-xl border border-gray-200 focus:border-red-400 outline-none text-sm transition" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number *</label>
                <input name="phone" type="tel" value={form.phone} onChange={handleChange} required placeholder="+91 98765 43210" className="w-full h-12 px-4 rounded-xl border border-gray-200 focus:border-red-400 outline-none text-sm transition" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">City / Location *</label>
                <input name="city" value={form.city} onChange={handleChange} required placeholder="Your business city" className="w-full h-12 px-4 rounded-xl border border-gray-200 focus:border-red-400 outline-none text-sm transition" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Vendor Category *</label>
                <select name="category" value={form.category} onChange={handleChange} required className="w-full h-12 px-4 rounded-xl border border-gray-200 focus:border-red-400 outline-none text-sm bg-white transition">
                  <option value="">Select category</option>
                  {vendorCategories.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">GST Number</label>
                <input name="gst" value={form.gst} onChange={handleChange} placeholder="GST number (if applicable)" className="w-full h-12 px-4 rounded-xl border border-gray-200 focus:border-red-400 outline-none text-sm transition" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Years in Business</label>
                <select name="experience" value={form.experience} onChange={handleChange} className="w-full h-12 px-4 rounded-xl border border-gray-200 focus:border-red-400 outline-none text-sm bg-white transition">
                  <option value="">Select experience</option>
                  <option>Less than 1 year</option>
                  <option>1–3 years</option>
                  <option>3–5 years</option>
                  <option>5–10 years</option>
                  <option>10+ years</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-semibold text-gray-700 mb-2">Products / Services Offered *</label>
                <textarea name="products" value={form.products} onChange={handleChange} required rows={3} placeholder="Describe the products or services you supply..." className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-red-400 outline-none text-sm resize-none transition" />
              </div>
              <div className="sm:col-span-2">
                <button type="submit" className="w-full h-12 bg-gradient-to-r from-red-600 to-orange-500 text-white font-bold rounded-xl hover:opacity-90 transition text-sm">
                  Submit Vendor Registration →
                </button>
              </div>
            </form>
          )}
        </section>
      </div>
    </div>
  );
}
