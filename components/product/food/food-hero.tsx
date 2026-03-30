"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronRight } from "lucide-react";

export function FoodHero() {
  return (
    <section className="relative min-h-[92vh] flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/images/category-food.webp"
          alt="Premium food-grade starch ingredients"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(105deg, rgba(10,36,21,0.88) 0%, rgba(10,36,21,0.72) 45%, rgba(10,36,21,0.38) 100%)",
          }}
        />
      </div>

      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle, rgba(255,179,71,0.07) 1px, transparent 1px)`,
          backgroundSize: "44px 44px",
        }}
      />

      <div className="container mx-auto px-4 lg:px-12 relative z-10 py-28">
        <nav
          className="flex items-center gap-2 text-xs mb-8 font-medium"
          aria-label="Breadcrumb"
          style={{ color: "rgba(255,255,255,0.55)" }}
        >
          <Link href="/" className="hover:text-white transition-colors">Home</Link>
          <ChevronRight className="h-3 w-3" />
          <Link href="/products" className="hover:text-white transition-colors">Products</Link>
          <ChevronRight className="h-3 w-3" />
          <span style={{ color: "#FFB347" }}>Food Grade Ingredients</span>
        </nav>

        <div className="max-w-3xl">
          <h1
            className="font-extrabold leading-[1.05] mb-5 tracking-tight"
            style={{
              fontSize: "clamp(2.2rem, 5vw, 4.2rem)",
              color: "#ffffff",
              textShadow: "0 2px 20px rgba(0,0,0,0.4)",
            }}
          >
            The Science of{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #FFB347 0%, #ffcf7d 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Taste & Texture:
            </span>
            <br />
            Premium Food Ingredients.
          </h1>

          <p
            className="text-base md:text-xl font-medium mb-4 leading-relaxed"
            style={{ color: "rgba(255,255,255,0.75)" }}
          >
            Manufacturing High-Purity Maize Starch, Liquid Glucose, and Functional
            Additives for the Global Food Industry.
          </p>

          <p
            className="text-sm md:text-base leading-relaxed mb-10 max-w-2xl"
            style={{ color: "rgba(255,255,255,0.6)" }}
          >
            In the competitive food landscape, texture determines preference and
            stability determines profit. Creativity Chemical Solution engineers
            high-performance food-grade starches, sweeteners, and functional
            preservatives — manufactured in state-of-the-art facilities in Salem
            and Coimbatore — empowering food scientists to create cleaner labels,
            longer shelf lives, and superior sensory experiences.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/contact?type=sample&category=food"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl font-bold text-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-2xl"
              style={{
                background: "linear-gradient(135deg, #FFB347 0%, #f59e0b 100%)",
                color: "#1a0a00",
                boxShadow: "0 6px 28px rgba(255,179,71,0.4)",
              }}
            >
              Request Formulation Sample
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      <div
        className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none"
        style={{
          background: "linear-gradient(to bottom, transparent, #ffffff)",
        }}
      />
    </section>
  );
}
