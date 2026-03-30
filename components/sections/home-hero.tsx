"use client";

import Link from "next/link";
import { ArrowRight, MessageCircle, Leaf, Award, Users, Factory } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MolecularBg } from "@/components/ui/molecular-bg";

const stats = [
  { value: "12+", label: "Years Experience", icon: Award, color: "#16a34a" },
  { value: "500+", label: "Trusted Clients", icon: Users, color: "#20B2AA" },
  { value: "8+", label: "Industries Served", icon: Factory, color: "#15803d" },
];

const productKeywords = [
  "Maize & Tapioca Starch",
  "Industrial Adhesives",
  "Liquid Glucose",
  "Biopolymers",
  "Packaging Solutions",
  "Industrial Chemicals",
  "Paper & Textile Auxiliaries",
  "Animal Nutrition",
];

export function HomeHero() {
  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: "linear-gradient(160deg, #f0fdf4 0%, #dcfce7 40%, #ccfbf1 100%)" }}
    >
      <MolecularBg />

      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle, rgba(34,197,94,0.10) 1px, transparent 1px)`,
          backgroundSize: "52px 52px",
          zIndex: 1,
        }}
      />

      <div
        className="absolute top-[-15%] right-[-8%] rounded-full pointer-events-none"
        style={{
          width: 560,
          height: 560,
          background: "radial-gradient(circle, rgba(34,197,94,0.14) 0%, transparent 70%)",
          filter: "blur(80px)",
          zIndex: 1,
          animation: "heroGreenOrb 18s ease-in-out infinite",
        }}
      />
      <div
        className="absolute bottom-[-10%] left-[-5%] rounded-full pointer-events-none"
        style={{
          width: 400,
          height: 400,
          background: "radial-gradient(circle, rgba(32,178,170,0.13) 0%, transparent 70%)",
          filter: "blur(70px)",
          zIndex: 1,
          animation: "heroTealOrb 22s ease-in-out infinite",
        }}
      />

      <div className="container mx-auto px-6 lg:px-12 relative py-28 lg:py-0" style={{ zIndex: 2 }}>
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">

          <div
            className="inline-flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-full mb-8 border"
            style={{
              background: "rgba(34,197,94,0.1)",
              borderColor: "rgba(34,197,94,0.3)",
              color: "#15803d",
            }}
          >
            <Leaf className="h-3.5 w-3.5" />
            Engineered for High-Performance Industries
          </div>

          <h1
            className="font-bold tracking-tight mb-5 leading-[1.06]"
            style={{
              fontSize: "clamp(2.2rem, 4.8vw, 4rem)",
              color: "#14532d",
              textShadow: "0 1px 2px rgba(0,0,0,0.06)",
            }}
          >
            High-Purity{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #16a34a 0%, #20B2AA 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Starch
            </span>
            , Adhesives &amp;{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #20B2AA 0%, #0d9488 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Specialty Chemical
            </span>
            {" "}Solutions.
          </h1>

          <h2
            className="text-base md:text-lg leading-relaxed mb-10 max-w-2xl font-normal"
            style={{ color: "#166534" }}
          >
            Creativity Chemical Solution manufactures premium bio-based starch derivatives,
            industrial adhesives, and foundational chemicals from our{" "}
            <span style={{ color: "#0f766e", fontWeight: 600 }}>
              Salem and Coimbatore facilities
            </span>
            . Trusted by 500+ clients across the food, packaging, paper, and textile sectors.
          </h2>

          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {productKeywords.map((kw) => (
              <span
                key={kw}
                className="text-xs font-semibold px-3 py-1.5 rounded-full border"
                style={{
                  background: "rgba(255,255,255,0.7)",
                  borderColor: "rgba(22,163,74,0.3)",
                  color: "#15803d",
                  backdropFilter: "blur(8px)",
                }}
              >
                {kw}
              </span>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mb-14 justify-center">
            <Button
              asChild
              size="lg"
              className="px-8 py-6 text-base font-semibold rounded-xl transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
              style={{
                background: "linear-gradient(135deg, #20B2AA 0%, #0d9488 100%)",
                color: "#fff",
                boxShadow: "0 6px 28px rgba(32,178,170,0.40)",
                border: "none",
              }}
            >
              <Link href="/products">
                Explore Products
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>

            <Button
              asChild
              variant="outline"
              size="lg"
              className="px-8 py-6 text-base font-semibold rounded-xl transition-all duration-300 hover:-translate-y-0.5"
              style={{
                border: "1.5px solid rgba(22,163,74,0.4)",
                color: "#15803d",
                background: "rgba(255,255,255,0.7)",
                backdropFilter: "blur(10px)",
              }}
            >
              <Link href="#contact">
                <MessageCircle className="mr-2 h-5 w-5" />
                Contact Us
              </Link>
            </Button>
          </div>

          <div
            className="flex flex-wrap items-stretch gap-0 rounded-2xl overflow-hidden border"
            style={{
              borderColor: "rgba(34,197,94,0.2)",
              background: "rgba(255,255,255,0.6)",
              backdropFilter: "blur(14px)",
              boxShadow: "0 4px 24px rgba(22,163,74,0.1)",
            }}
          >
            {stats.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="flex flex-col items-center justify-center px-10 py-5 flex-1 min-w-[130px]"
                  style={{
                    borderRight: i < stats.length - 1 ? "1px solid rgba(34,197,94,0.15)" : "none",
                  }}
                >
                  <Icon className="h-4 w-4 mb-1.5" style={{ color: stat.color }} />
                  <span
                    className="text-2xl font-bold leading-none"
                    style={{ color: stat.color }}
                  >
                    {stat.value}
                  </span>
                  <span
                    className="text-[10px] font-medium uppercase tracking-widest mt-1 text-center"
                    style={{ color: "#4b7c5e" }}
                  >
                    {stat.label}
                  </span>
                </div>
              );
            })}
          </div>

        </div>
      </div>

    </section>
  );
}
