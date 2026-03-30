import Image from "next/image";
import { Leaf, Factory, MapPin, Calendar, Users } from "lucide-react";

const highlights = [
  {
    value: "2012",
    label: "Established",
    icon: Calendar,
    desc: "Founded in Coimbatore with a single conviction — high-purity chemical inputs for Indian manufacturing.",
    color: "#0d9488",
    bg: "#ccfbf1",
    border: "#99f6e4",
  },
  {
    value: "500+",
    label: "Clients Across India",
    icon: Users,
    desc: "Food processing, corrugated packaging, paper mills, textile factories, and petroleum processing.",
    color: "#16a34a",
    bg: "#dcfce7",
    border: "#bbf7d0",
  },
  {
    value: "100K+",
    label: "Tonnes Annual Capacity",
    icon: Factory,
    desc: "Dual facilities in Coimbatore and Salem powering large-scale, consistent production.",
    color: "#0d9488",
    bg: "#ccfbf1",
    border: "#99f6e4",
  },
  {
    value: "12+",
    label: "Years of Expertise",
    icon: MapPin,
    desc: "Every formulation engineered to solve real manufacturing challenges across demanding sectors.",
    color: "#16a34a",
    bg: "#dcfce7",
    border: "#bbf7d0",
  },
];

export function AboutFoundation() {
  return (
    <section
      className="relative overflow-hidden"
      style={{ background: "linear-gradient(150deg, #f0fdf4 0%, #ccfbf1 50%, #e0f2fe 100%)" }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(13,148,136,0.06) 1px, transparent 1px)",
          backgroundSize: "52px 52px",
        }}
      />

      <div className="container mx-auto px-6 lg:px-12 pt-20 lg:pt-28 relative z-10">

        {/* ── Badge ── */}
        <div
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-7 border"
          style={{
            background: "rgba(13,148,136,0.08)",
            borderColor: "rgba(13,148,136,0.25)",
            color: "#0d9488",
          }}
        >
          <Leaf className="h-3.5 w-3.5" />
          Established 2012 · Coimbatore, Tamil Nadu
        </div>

        {/* ── Full-width headline ── */}
        <h1
          className="font-extrabold leading-tight mb-12 text-deep-blue"
          style={{ fontSize: "clamp(2.4rem, 5vw, 4rem)" }}
        >
          A Premier Chemical Manufacturer —{" "}
          <span style={{ color: "#0d9488" }}>Rooted in Coimbatore</span>
        </h1>

        {/* ── Two-column: paragraph + image side by side ── */}
        <div className="grid lg:grid-cols-2 gap-12 xl:gap-20 items-center mb-12">

          {/* LEFT: body text */}
          <p className="text-base md:text-lg leading-relaxed text-charcoal-gray">
            In the heart of Coimbatore, Tamil Nadu,{" "}
            <strong className="text-deep-blue">Creativity Chemical Solution</strong> has stood as a
            trusted manufacturer and technical partner to India's industrial economy for over a
            decade. Founded in 2012, our journey began with a single conviction: that Indian
            manufacturing deserved access to high-purity, consistently formulated chemical inputs
            — without compromise.
          </p>

          {/* RIGHT: image */}
          <div
            className="relative w-full rounded-2xl overflow-hidden shadow-lg"
            style={{ aspectRatio: "16/9" }}
          >
            <Image
              src="/images/about-company.webp"
              alt="Creativity Chemical Solution manufacturing facility in Coimbatore and Salem, Tamil Nadu"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: "linear-gradient(to top, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.1) 50%, transparent 100%)",
              }}
            />
            <p className="absolute bottom-4 left-5 right-5 text-white text-sm font-semibold leading-snug">
              State-of-the-art manufacturing in Coimbatore &amp; Salem, Tamil Nadu
            </p>
          </div>
        </div>

        {/* ── Full-width horizontal 4-badge highlights strip ── */}
        <div
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-0 rounded-2xl overflow-hidden mb-0"
          style={{ border: "1.5px solid #99f6e4" }}
        >
          {highlights.map((h, i) => {
            const Icon = h.icon;
            return (
              <div
                key={h.label}
                className="flex gap-5 items-start px-6 py-7"
                style={{
                  background: h.bg,
                  borderRight: i < highlights.length - 1 ? "1.5px solid #99f6e4" : undefined,
                  borderBottom: i < 2 ? "1.5px solid #99f6e4" : undefined,
                }}
              >
                <Icon className="h-5 w-5 shrink-0 mt-0.5" style={{ color: h.color }} />
                <div>
                  <div
                    className="text-2xl font-extrabold leading-none mb-1"
                    style={{ color: h.color }}
                  >
                    {h.value}
                  </div>
                  <div className="font-bold text-deep-blue text-sm mb-1">{h.label}</div>
                  <p className="text-xs text-charcoal-gray leading-relaxed">{h.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* ── Mission banner ── */}
        <div className="py-10">
          <div
            className="rounded-2xl px-8 py-7 text-center"
            style={{
              background: "rgba(255,255,255,0.7)",
              border: "1px solid rgba(13,148,136,0.18)",
              backdropFilter: "blur(8px)",
            }}
          >
            <p className="text-base md:text-lg font-medium text-charcoal-gray max-w-4xl mx-auto leading-relaxed">
              <span className="font-bold text-deep-blue">Our Mission:</span>{" "}
              To empower India's critical manufacturing sectors with uncompromised, high-purity chemical
              inputs that drive operational efficiency — combining deep technical expertise, consistent
              quality, and a genuine commitment to sustainable, bio-based innovation.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
