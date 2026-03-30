"use client";

import { Leaf, MapPin, ArrowDown } from "lucide-react";

export function AboutHero() {
  return (
    <section
      className="relative min-h-[70vh] flex items-center overflow-hidden"
      style={{
        background: "linear-gradient(150deg, #f0fdf4 0%, #ccfbf1 50%, #e0f2fe 100%)",
      }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle, rgba(13,148,136,0.06) 1px, transparent 1px)`,
          backgroundSize: "48px 48px",
        }}
      />

      <div className="container mx-auto px-6 lg:px-12 relative py-24 lg:py-32 z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div
            className="inline-flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-full mb-8 border"
            style={{
              background: "rgba(13,148,136,0.08)",
              borderColor: "rgba(13,148,136,0.25)",
              color: "#0d9488",
            }}
          >
            <Leaf className="h-3.5 w-3.5" />
            Established 2012 · Coimbatore, Tamil Nadu
          </div>

          <h1
            className="font-bold tracking-tight mb-6 leading-tight text-deep-blue"
            style={{ fontSize: "clamp(2.4rem, 5vw, 4.2rem)" }}
          >
            Rooted in Chemistry.{" "}
            <span style={{ color: "#0d9488" }}>
              Driven by Innovation.
            </span>
          </h1>

          <p className="text-lg md:text-xl leading-relaxed mb-10 max-w-3xl mx-auto text-charcoal-gray">
            Delivering high-purity starch, bio-based adhesives, and essential industrial
            chemicals from Coimbatore to industries across India — and growing international markets.
          </p>

          <div className="flex flex-wrap justify-center gap-6 mt-10">
            {[
              { value: "12+", label: "Years of Expertise" },
              { value: "500+", label: "Trusted Clients" },
              { value: "20+", label: "Product Range" },
              { value: "Pan-India", label: "Dealer Network" },
            ].map((s) => (
              <div
                key={s.label}
                className="flex flex-col items-center px-6 py-4 rounded-xl"
                style={{
                  background: "rgba(255,255,255,0.7)",
                  border: "1px solid rgba(13,148,136,0.25)",
                  backdropFilter: "blur(10px)",
                  minWidth: 120,
                }}
              >
                <span className="text-2xl font-bold" style={{ color: "#0d9488" }}>
                  {s.value}
                </span>
                <span className="text-xs font-medium uppercase tracking-wider mt-1" style={{ color: "#374151" }}>
                  {s.label}
                </span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-center gap-2 mt-12" style={{ color: "#0d9488" }}>
            <MapPin className="h-4 w-4" />
            <span className="text-sm font-medium text-charcoal-gray">Coimbatore & Salem Manufacturing Facilities, Tamil Nadu, India</span>
          </div>
        </div>
      </div>

      <div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 z-10"
        style={{ color: "rgba(13,148,136,0.5)" }}
      >
        <ArrowDown className="h-5 w-5 animate-bounce" />
      </div>
    </section>
  );
}
