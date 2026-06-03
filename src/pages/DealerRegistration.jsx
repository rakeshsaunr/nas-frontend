import { useState } from "react";

const dealerBenefits = [
  { icon: "💵", title: "Best Trade Margins", desc: "Attractive dealer margins on all products — CCTV, biometrics, networking equipment, and more." },
  { icon: "🚚", title: "Fast Delivery", desc: "Quick order fulfillment from our Indore warehouse with reliable logistics partners." },
  { icon: "🔒", title: "Authorized Dealership", desc: "Carry the NAS Vision authorized dealer badge to build trust with your customers." },
  { icon: "🛠️", title: "Technical Backup", desc: "Get our technical team's support for complex installations and product queries." },
  { icon: "📦", title: "Full Product Range", desc: "Access to all brands and product categories we deal in — from entry-level to enterprise." },
  { icon: "📢", title: "Co-Op Marketing", desc: "Benefit from regional marketing activities, trade shows, and shared advertising." },
];

const productCategories = [
  "CCTV / IP Surveillance Cameras",
  "DVR / NVR Recorders",
  "Biometric Attendance Systems",
  "Access Control Systems",
  "EPABX / IP-PBX Systems",
  "Networking Equipment (LAN/WAN)",
  "WiFi Access Points & Routers",
  "Video Door Phones",
  "Home Automation Devices",
  "Security Alarms & Sensors",
];

export default function DealerRegistration() {
  const [form, setForm] = useState({
    name: "", company: "", email: "", phone: "", city: "", gst: "", category: [], turnover: ""
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleCategoryToggle = (cat) => {
    const existing = form.category;
    if (existing.includes(cat)) {
      setForm({ ...form, category: existing.filter((c) => c !== cat) });
    } else {
      setForm({ ...form, category: [...existing, cat] });
    }
  };

  const handleSubmit = (e) => { e.preventDefault(); setSubmitted(true); };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-red-700 via-red-600 to-orange-500 text-white py-20 px-6 overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-10 right-20 w-72 h-72 rounded-full bg-white blur-3xl" />
        </div>
        <div className="relative max-w-4xl mx-auto text-center">
          <p className="text-xs tracking-widest uppercase text-red-200 mb-4">Trade Partners</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-5 leading-tight">
            Dealer<br />
            <span className="text-orange-200">Registration</span>
          </h1>
          <p className="text-red-100 text-lg max-w-xl mx-auto leading-relaxed">
            Become an authorized dealer and grow your business with our complete range of security and automation products.
          </p>
          <div className="flex flex-wrap gap-4 justify-center mt-8">
            <a href="#register" className="px-7 py-3 bg-white text-red-700 rounded-xl font-semibold hover:bg-red-50 transition text-sm">Register Now</a>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-6 py-16 space-y-20">

        {/* Benefits */}
        <section>
          <p className="text-xs tracking-widest uppercase text-gray-400 mb-2">Why Become a Dealer</p>
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Dealer Benefits</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {dealerBenefits.map((b) => (
              <div key={b.title} className="bg-white border border-gray-100 rounded-2xl p-6 hover:border-red-200 hover:shadow-sm transition group">
                <span className="text-3xl mb-4 block">{b.icon}</span>
                <h3 className="text-sm font-bold text-gray-900 group-hover:text-red-600 transition mb-2">{b.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Product Categories */}
        <section>
          <p className="text-xs tracking-widest uppercase text-gray-400 mb-2">Our Product Portfolio</p>
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Products You Can Deal In</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {productCategories.map((cat) => (
              <div key={cat} className="flex items-center gap-3 bg-white border border-gray-100 rounded-xl px-5 py-3.5 text-sm text-gray-700">
                <span className="text-red-500">✓</span>
                {cat}
              </div>
            ))}
          </div>
        </section>

        {/* Registration Form */}
        <section id="register" className="bg-white border border-gray-100 rounded-2xl p-8 md:p-12">
          <p className="text-xs tracking-widest uppercase text-gray-400 mb-2">Dealer Application</p>
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Register as a Dealer</h2>
          {submitted ? (
            <div className="bg-green-50 border border-green-200 text-green-700 rounded-2xl p-6 text-sm font-semibold">
              ✅ Your dealer registration has been submitted! Our sales team will contact you within 2 working days.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Contact Person *</label>
                  <input name="name" value={form.name} onChange={handleChange} required placeholder="Your full name" className="w-full h-12 px-4 rounded-xl border border-gray-200 focus:border-red-400 outline-none text-sm transition" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Business Name *</label>
                  <input name="company" value={form.company} onChange={handleChange} required placeholder="Your shop / company name" className="w-full h-12 px-4 rounded-xl border border-gray-200 focus:border-red-400 outline-none text-sm transition" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address *</label>
                  <input name="email" type="email" value={form.email} onChange={handleChange} required placeholder="you@email.com" className="w-full h-12 px-4 rounded-xl border border-gray-200 focus:border-red-400 outline-none text-sm transition" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number *</label>
                  <input name="phone" type="tel" value={form.phone} onChange={handleChange} required placeholder="+91 98765 43210" className="w-full h-12 px-4 rounded-xl border border-gray-200 focus:border-red-400 outline-none text-sm transition" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">City / Location *</label>
                  <input name="city" value={form.city} onChange={handleChange} required placeholder="Your operating city" className="w-full h-12 px-4 rounded-xl border border-gray-200 focus:border-red-400 outline-none text-sm transition" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">GST Number</label>
                  <input name="gst" value={form.gst} onChange={handleChange} placeholder="GST registration number (if applicable)" className="w-full h-12 px-4 rounded-xl border border-gray-200 focus:border-red-400 outline-none text-sm transition" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">Product Categories Interested In</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {productCategories.map((cat) => (
                    <label key={cat} className="flex items-center gap-2 cursor-pointer text-xs text-gray-600 hover:text-red-600 transition">
                      <input
                        type="checkbox"
                        checked={form.category.includes(cat)}
                        onChange={() => handleCategoryToggle(cat)}
                        className="accent-red-600 w-4 h-4 flex-shrink-0"
                      />
                      {cat}
                    </label>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Expected Monthly Turnover</label>
                <select name="turnover" value={form.turnover} onChange={handleChange} className="w-full h-12 px-4 rounded-xl border border-gray-200 focus:border-red-400 outline-none text-sm bg-white transition">
                  <option value="">Select range</option>
                  <option>Below ₹50,000</option>
                  <option>₹50,000 – ₹2,00,000</option>
                  <option>₹2,00,000 – ₹5,00,000</option>
                  <option>Above ₹5,00,000</option>
                </select>
              </div>
              <button type="submit" className="w-full h-12 bg-gradient-to-r from-red-600 to-orange-500 text-white font-bold rounded-xl hover:opacity-90 transition text-sm">
                Submit Dealer Registration →
              </button>
            </form>
          )}
        </section>
      </div>
    </div>
  );
}
