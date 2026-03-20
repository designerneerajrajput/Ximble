import React from "react";

const stats = [
  { value: "150+", label: "Countries Covered" },
  { value: "10K+", label: "Shipments Daily" },
  { value: "500+", label: "Global Partners" },
  { value: "99.9%", label: "Uptime Guaranteed" },
];

const team = [
  { name: "Arjun Mehta", role: "Chief Executive Officer", initials: "AM" },
  { name: "Priya Sharma", role: "Chief Technology Officer", initials: "PS" },
  { name: "Rohan Das", role: "Head of Operations", initials: "RD" },
  { name: "Neha Kapoor", role: "Head of Compliance", initials: "NK" },
];

const values = [
  { icon: "🎯", title: "Mission-Driven", desc: "We exist to simplify global trade and make supply chains work for everyone — from startups to enterprises." },
  { icon: "🤝", title: "Trust & Transparency", desc: "Every decision we make is guided by honesty, accountability, and a commitment to our clients' success." },
  { icon: "⚡", title: "Innovation First", desc: "We constantly push the boundaries of technology to deliver faster, smarter, and more reliable solutions." },
  { icon: "🌍", title: "Global Mindset", desc: "With operations across 150+ countries, we think globally and act locally for every client we serve." },
];

const AboutUs = () => {
  return (
    <div className="bg-white">

      {/* Hero */}
      <section className="bg-[#004A69] text-white py-20 px-4">
        <div className="container mx-auto text-center max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-200 mb-3">
            Who We Are
          </p>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
            Powering Global Trade,<br />One Shipment at a Time
          </h1>
          <p className="text-white/70 text-base md:text-lg leading-relaxed">
            We are a technology-driven supply chain company on a mission to make global
            commerce seamless, transparent, and accessible for businesses of every size.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-[#003854] text-white py-12 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((s, i) => (
              <div key={i}>
                <p className="text-4xl font-bold text-white mb-1">{s.value}</p>
                <p className="text-white/60 text-sm uppercase tracking-wide">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-14 items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-[#0082b8] mb-3">
                Our Story
              </p>
              <h2 className="text-3xl font-bold text-[#004A69] mb-5 leading-snug">
                Built to Solve Real Problems in Global Trade
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Founded with a vision to eliminate friction from international trade, our platform
                was born from the frustrations of real businesses struggling with fragmented
                supply chains, compliance nightmares, and lack of visibility.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                Today, we serve hundreds of companies across 150+ countries — helping them
                orchestrate supply chains, stay compliant, and trade with confidence.
              </p>
              <p className="text-gray-500 text-sm leading-relaxed border-l-4 border-[#0082b8] pl-4 bg-blue-50/40 py-2 pr-3 rounded-r-md">
                Our technology connects every node in the supply chain — from first-mile
                pickup to last-mile delivery — in one intelligent, unified platform.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {values.map((v, i) => (
                <div key={i} className="bg-gray-50 rounded-xl p-5 border border-gray-100">
                  <div className="text-3xl mb-3">{v.icon}</div>
                  <h3 className="font-bold text-[#004A69] text-sm mb-1">{v.title}</h3>
                  <p className="text-gray-500 text-xs leading-relaxed">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto max-w-4xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#0082b8] mb-3">
            The People Behind It
          </p>
          <h2 className="text-3xl font-bold text-[#004A69] mb-12">Meet Our Team</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <div key={i} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 text-center">
                <div className="w-16 h-16 rounded-full bg-[#004A69] text-white text-lg font-bold flex items-center justify-center mx-auto mb-4">
                  {member.initials}
                </div>
                <h3 className="font-bold text-[#004A69] text-sm mb-1">{member.name}</h3>
                <p className="text-gray-400 text-xs">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#004A69] text-white py-16 px-4 text-center">
        <div className="container mx-auto max-w-2xl">
          <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Supply Chain?</h2>
          <p className="text-white/70 mb-8 leading-relaxed">
            Join hundreds of companies already using our platform to simplify global trade.
          </p>
          <a
            href="/contact"
            className="inline-block bg-white text-[#004A69] font-bold px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors duration-300"
          >
            Get Started Today →
          </a>
        </div>
      </section>

    </div>
  );
};

export default AboutUs;