import { useState } from "react";

const benefits = [
  {
    icon: "🤝",
    title: "Co-Branding Opportunities",
    desc: "Get access to co-branded marketing materials, joint proposals, and shared visibility with a trusted brand in the industry.",
  },
  {
    icon: "💰",
    title: "Attractive Revenue Sharing",
    desc: "Earn competitive referral commissions and revenue share on every successful project delivered together.",
  },
  {
    icon: "📦",
    title: "Product & Technical Support",
    desc: "Access our full product portfolio, technical team, and on-site support to deliver seamless solutions to your clients.",
  },
  {
    icon: "🎓",
    title: "Training & Enablement",
    desc: "Regular product training, certifications, and skill sessions to keep you and your team ahead of the curve.",
  },
  {
    icon: "📊",
    title: "Dedicated Account Manager",
    desc: "You get a dedicated point of contact who will help you close deals, resolve escalations, and grow your business.",
  },
  {
    icon: "🌐",
    title: "Lead Generation Support",
    desc: "We actively collaborate and share qualified leads for joint pursuits in our operational geographies.",
  },
];

const partnerTypes = [
  { label: "System Integrator", desc: "Companies that design and install IT & security solutions" },
  { label: "IT Reseller / VAR", desc: "Value-added resellers looking to expand their solution portfolio" },
  { label: "Consultant / Architect", desc: "Independent consultants who specify solutions for clients" },
  { label: "Real Estate / Builder", desc: "Builders wanting smart & secure infrastructure in their projects" },
  { label: "Corporate / Enterprise", desc: "Large organizations looking for preferred vendor partnerships" },
];

export default function PartnerWithUs() {
  const [form, setForm] = useState({ name: "", company: "", email: "", phone: "", type: "", message: "" });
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
          <p className="text-xs tracking-widest uppercase text-red-200 mb-4">Grow Together</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-5 leading-tight">
            Partner<br />
            <span className="text-orange-200">With Us</span>
          </h1>
          <p className="text-red-100 text-lg max-w-xl mx-auto leading-relaxed">
            Join our partner ecosystem and co-deliver advanced security & automation solutions with a brand that clients trust.
          </p>
          <div className="flex flex-wrap gap-4 justify-center mt-8">
            <a href="#become-partner" className="px-7 py-3 bg-white text-red-700 rounded-xl font-semibold hover:bg-red-50 transition text-sm">Become a Partner</a>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-6 py-16 space-y-20">

        {/* Partner Types */}
        <section>
          <p className="text-xs tracking-widest uppercase text-gray-400 mb-2">Who Can Partner</p>
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Partner Types</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {partnerTypes.map((p) => (
              <div key={p.label} className="bg-white border border-gray-100 rounded-2xl p-6 hover:border-red-200 hover:shadow-sm transition">
                <div className="text-sm font-bold text-gray-900 mb-1">{p.label}</div>
                <div className="text-xs text-gray-500 leading-relaxed">{p.desc}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Benefits */}
        <section>
          <p className="text-xs tracking-widest uppercase text-gray-400 mb-2">Partnership Advantages</p>
          <h2 className="text-2xl font-bold text-gray-900 mb-8">What You Get</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((b) => (
              <div key={b.title} className="bg-white border border-gray-100 rounded-2xl p-6 hover:border-red-200 hover:shadow-sm transition group">
                <span className="text-3xl mb-4 block">{b.icon}</span>
                <h3 className="text-sm font-bold text-gray-900 group-hover:text-red-600 transition mb-2">{b.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Form */}
        <section id="become-partner" className="bg-white border border-gray-100 rounded-2xl p-8 md:p-12">
          <p className="text-xs tracking-widest uppercase text-gray-400 mb-2">Get Started</p>
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Register as a Partner</h2>
          {submitted ? (
            <div className="bg-green-50 border border-green-200 text-green-700 rounded-2xl p-6 text-sm font-semibold">
              ✅ Thank you for your interest! Our partnership team will reach out within 2–3 business days.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Contact Person *</label>
                <input name="name" value={form.name} onChange={handleChange} required placeholder="Your full name" className="w-full h-12 px-4 rounded-xl border border-gray-200 focus:border-red-400 outline-none text-sm transition" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Company Name *</label>
                <input name="company" value={form.company} onChange={handleChange} required placeholder="Your company name" className="w-full h-12 px-4 rounded-xl border border-gray-200 focus:border-red-400 outline-none text-sm transition" />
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
                <label className="block text-sm font-semibold text-gray-700 mb-2">Partner Type *</label>
                <select name="type" value={form.type} onChange={handleChange} required className="w-full h-12 px-4 rounded-xl border border-gray-200 focus:border-red-400 outline-none text-sm bg-white transition">
                  <option value="">Select partner type</option>
                  {partnerTypes.map((p) => <option key={p.label} value={p.label}>{p.label}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Brief Message</label>
                <input name="message" value={form.message} onChange={handleChange} placeholder="Tell us about your business" className="w-full h-12 px-4 rounded-xl border border-gray-200 focus:border-red-400 outline-none text-sm transition" />
              </div>
              <div className="sm:col-span-2">
                <button type="submit" className="w-full h-12 bg-gradient-to-r from-red-600 to-orange-500 text-white font-bold rounded-xl hover:opacity-90 transition text-sm">
                  Submit Partnership Request →
                </button>
              </div>
            </form>
          )}
        </section>
      </div>
    </div>
  );
}
