import { useState } from "react";

const steps = [
  { num: "01", title: "Inquiry & Evaluation", desc: "Submit your interest form. Our franchise team will assess your profile and city potential." },
  { num: "02", title: "Meeting & Discussion", desc: "A detailed in-person or online meeting to walk you through the franchise model, investment, and returns." },
  { num: "03", title: "Agreement & Onboarding", desc: "Sign the franchise agreement and complete the onboarding process including training." },
  { num: "04", title: "Setup & Launch", desc: "We help you set up your office, team, and marketing assets for a successful launch." },
  { num: "05", title: "Ongoing Support", desc: "Receive continuous operational support, lead sharing, and regular business reviews." },
];

const highlights = [
  { icon: "🏙️", label: "City-Level Exclusivity", desc: "Get exclusive rights to operate in your chosen city or district." },
  { icon: "📋", label: "Proven Business Model", desc: "Operate with a tested playbook refined over 30 years of experience." },
  { icon: "🎓", label: "Full Training Program", desc: "Technical, sales, and operations training for you and your team." },
  { icon: "📣", label: "Marketing Support", desc: "Central marketing campaigns, digital leads, and brand materials." },
  { icon: "🔧", label: "Technical Backbone", desc: "Access to our engineers for complex projects and escalation support." },
  { icon: "💼", label: "Low Investment", desc: "Start your business with a structured, affordable investment model." },
];

const faqs = [
  { q: "What is the minimum investment required?", a: "The investment varies by city size. Our team will discuss exact figures during your consultation meeting." },
  { q: "Do I need a technical background?", a: "Not necessarily. While a basic understanding of electronics or IT helps, we provide comprehensive training to get you started." },
  { q: "How long does it take to go live?", a: "From agreement signing, most franchisees go live within 4–8 weeks." },
  { q: "Is there a royalty fee?", a: "Yes, a nominal monthly royalty is part of the franchise model. Details are shared during the inquiry process." },
];

export default function FranchiseOpportunity() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", city: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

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
          <p className="text-xs tracking-widest uppercase text-red-200 mb-4">Business Opportunity</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-5 leading-tight">
            Franchise<br />
            <span className="text-orange-200">Opportunity</span>
          </h1>
          <p className="text-red-100 text-lg max-w-xl mx-auto leading-relaxed">
            Become an authorized NAS Vision franchise and run your own security & automation business with our brand, training, and full support.
          </p>
          <div className="flex flex-wrap gap-4 justify-center mt-8">
            <a href="#apply" className="px-7 py-3 bg-white text-red-700 rounded-xl font-semibold hover:bg-red-50 transition text-sm">Apply for Franchise</a>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-6 py-16 space-y-20">

        {/* Highlights */}
        <section>
          <p className="text-xs tracking-widest uppercase text-gray-400 mb-2">Why Choose Us</p>
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Franchise Advantages</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {highlights.map((h) => (
              <div key={h.label} className="bg-white border border-gray-100 rounded-2xl p-6 hover:border-red-200 hover:shadow-sm transition group">
                <span className="text-3xl mb-4 block">{h.icon}</span>
                <h3 className="text-sm font-bold text-gray-900 group-hover:text-red-600 transition mb-2">{h.label}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{h.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Process */}
        <section>
          <p className="text-xs tracking-widest uppercase text-gray-400 mb-2">How It Works</p>
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Onboarding Process</h2>
          <div className="space-y-4">
            {steps.map((s, i) => (
              <div key={s.num} className="flex gap-6 items-start bg-white border border-gray-100 rounded-2xl p-6 hover:border-red-200 transition">
                <div className="text-2xl font-black text-red-100 flex-shrink-0 w-10">{s.num}</div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900 mb-1">{s.title}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FAQs */}
        <section>
          <p className="text-xs tracking-widest uppercase text-gray-400 mb-2">Common Questions</p>
          <h2 className="text-2xl font-bold text-gray-900 mb-8">FAQs</h2>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white border border-gray-100 rounded-2xl overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full text-left px-6 py-4 text-sm font-semibold text-gray-900 flex justify-between items-center hover:bg-gray-50 transition"
                >
                  {faq.q}
                  <span className={`text-red-500 transition-transform duration-200 ${openFaq === i ? "rotate-180" : ""}`}>▼</span>
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-5 text-sm text-gray-500 leading-relaxed border-t border-gray-50 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Form */}
        <section id="apply" className="bg-white border border-gray-100 rounded-2xl p-8 md:p-12">
          <p className="text-xs tracking-widest uppercase text-gray-400 mb-2">Start Your Journey</p>
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Apply for Franchise</h2>
          {submitted ? (
            <div className="bg-green-50 border border-green-200 text-green-700 rounded-2xl p-6 text-sm font-semibold">
              ✅ We've received your franchise inquiry! Our team will contact you within 2 business days.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name *</label>
                <input name="name" value={form.name} onChange={handleChange} required placeholder="Your full name" className="w-full h-12 px-4 rounded-xl border border-gray-200 focus:border-red-400 outline-none text-sm transition" />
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
                <label className="block text-sm font-semibold text-gray-700 mb-2">Preferred City *</label>
                <input name="city" value={form.city} onChange={handleChange} required placeholder="e.g. Bhopal, Gwalior" className="w-full h-12 px-4 rounded-xl border border-gray-200 focus:border-red-400 outline-none text-sm transition" />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-semibold text-gray-700 mb-2">Additional Information</label>
                <textarea name="message" value={form.message} onChange={handleChange} rows={3} placeholder="Tell us about your background, investment capacity, etc." className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-red-400 outline-none text-sm resize-none transition" />
              </div>
              <div className="sm:col-span-2">
                <button type="submit" className="w-full h-12 bg-gradient-to-r from-red-600 to-orange-500 text-white font-bold rounded-xl hover:opacity-90 transition text-sm">
                  Submit Franchise Inquiry →
                </button>
              </div>
            </form>
          )}
        </section>
      </div>
    </div>
  );
}
