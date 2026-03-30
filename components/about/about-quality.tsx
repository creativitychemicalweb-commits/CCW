"use client";

import { FlaskConical, Globe, Leaf, Zap, ShieldCheck, TrendingUp } from "lucide-react";

const pillars = [
  {
    icon: FlaskConical,
    title: "Advanced Formulations",
    desc: "Leveraging modern manufacturing practices to ensure high-purity outputs across our starch, adhesive, and bulk chemical portfolios. Every batch is tested to meet stringent internal and client specifications.",
    accent: "#0d9488",
  },
  {
    icon: Globe,
    title: "National Strength, Global Reach",
    desc: "Deeply rooted in India's industrial landscape — providing highly responsive, reliable supply chain solutions while consistently expanding our footprint to serve international clients.",
    accent: "#16a34a",
  },
  {
    icon: Leaf,
    title: "Sustainable Focus",
    desc: "Dedicated to promoting bio-based adhesives and eco-friendly starch solutions that help our clients meet their environmental responsibilities without sacrificing performance.",
    accent: "#0d9488",
  },
  {
    icon: Zap,
    title: "Continuous Improvement",
    desc: "Our R&D function continuously refines formulations and manufacturing processes, keeping our product range aligned with evolving industrial standards and regulatory requirements.",
    accent: "#16a34a",
  },
  {
    icon: ShieldCheck,
    title: "Rigorous Quality Control",
    desc: "Every production run undergoes multi-stage quality checks. Consistency of raw material inputs directly dictates the quality of our clients' final products — we take that responsibility seriously.",
    accent: "#0d9488",
  },
  {
    icon: TrendingUp,
    title: "Operational Efficiency",
    desc: "Our state-of-the-art Salem and Coimbatore facilities are engineered for scale — with a 100,000-ton annual production capacity ensuring reliable, on-time delivery for even the most demanding supply chains.",
    accent: "#16a34a",
  },
];

const footprintStats = [
  { value: "100K+", unit: "Tonnes", label: "Annual Production Capacity", color: "#0d9488", bg: "#ccfbf1", border: "#99f6e4" },
  { value: "2", unit: "Facilities", label: "State-of-the-Art Plants", color: "#16a34a", bg: "#dcfce7", border: "#bbf7d0" },
  { value: "8+", unit: "Industries", label: "Consistently Served", color: "#0d9488", bg: "#ccfbf1", border: "#99f6e4" },
  { value: "20+", unit: "Products", label: "Active Formulations", color: "#16a34a", bg: "#dcfce7", border: "#bbf7d0" },
];

export function AboutQuality() {
  return (
    <section
      className="py-20 md:py-24"
      style={{ background: "linear-gradient(180deg, #ffffff 0%, #f0fdf4 100%)" }}
    >
      <div className="container mx-auto px-6 lg:px-12 max-w-6xl">

        <div className="text-center mb-12">
          <span
            className="inline-block font-semibold text-xs uppercase tracking-widest mb-3"
            style={{ color: "#0d9488" }}
          >
            Manufacturing Philosophy
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-deep-blue mb-3">
            Uncompromising Quality, Delivered Consistently
          </h2>
          <p className="text-charcoal-gray max-w-2xl mx-auto text-base leading-relaxed">
            In industrial manufacturing, the consistency of your raw materials dictates
            the quality of your final product. Our philosophy is built around stringent
            quality control and continuous improvement.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {pillars.map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.title}
                className="group rounded-2xl p-7 hover:-translate-y-1 transition-all duration-300"
                style={{
                  background: "#fff",
                  border: `1.5px solid ${p.accent}22`,
                  boxShadow: "0 2px 16px rgba(0,0,0,0.04)",
                }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
                  style={{ background: `${p.accent}14` }}
                >
                  <Icon className="h-6 w-6" style={{ color: p.accent }} />
                </div>
                <h3 className="text-base font-bold text-deep-blue mb-2">{p.title}</h3>
                <p className="text-sm text-charcoal-gray leading-relaxed">{p.desc}</p>
                <div
                  className="w-8 h-0.5 rounded-full mt-5 transition-all duration-300 group-hover:w-16"
                  style={{ background: p.accent }}
                />
              </div>
            );
          })}
        </div>

        <div
          className="mt-12 rounded-2xl p-8 md:p-10"
          style={{
            background: "linear-gradient(135deg, #f0fdf4 0%, #ccfbf1 100%)",
            border: "1.5px solid #99f6e4",
          }}
        >
          <div className="text-center mb-8">
            <span
              className="text-xs font-bold uppercase tracking-widest"
              style={{ color: "#0d9488" }}
            >
              Our Manufacturing Footprint
            </span>
            <div
              className="w-10 h-0.5 rounded-full mx-auto mt-2"
              style={{ background: "rgba(13,148,136,0.35)" }}
            />
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {footprintStats.map((s) => (
              <div
                key={s.label}
                className="flex flex-col items-center text-center rounded-xl p-5"
                style={{ background: s.bg, border: `1px solid ${s.border}` }}
              >
                <div
                  className="text-3xl md:text-4xl font-extrabold leading-none mb-0.5"
                  style={{ color: s.color }}
                >
                  {s.value}
                </div>
                <div
                  className="text-xs font-bold uppercase tracking-wider mb-1.5"
                  style={{ color: s.color }}
                >
                  {s.unit}
                </div>
                <div className="text-xs font-medium leading-snug text-charcoal-gray text-center">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
