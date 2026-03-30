"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronRight } from "lucide-react";

interface ProductHeroSectionProps {
  title: string;
  highlightWord?: string;
  subtitle: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  breadcrumbLabel: string;
  breadcrumbSlug: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  accentColor?: string;
  accentColorLight?: string;
  overlayFrom?: string;
  overlayMid?: string;
  overlayTo?: string;
}

export function ProductHeroSection({
  title,
  highlightWord,
  subtitle,
  description,
  imageSrc,
  imageAlt,
  breadcrumbLabel,
  breadcrumbSlug,
  primaryCtaLabel,
  primaryCtaHref,
  accentColor = "#FFB347",
  accentColorLight = "#ffcf7d",
  overlayFrom = "rgba(10,36,21,0.88)",
  overlayMid = "rgba(10,36,21,0.72)",
  overlayTo = "rgba(10,36,21,0.38)",
}: ProductHeroSectionProps) {
  const titleParts = highlightWord ? title.split(highlightWord) : [title];

  return (
    <section className="relative min-h-[85vh] flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(105deg, ${overlayFrom} 0%, ${overlayMid} 45%, ${overlayTo} 100%)`,
          }}
        />
      </div>

      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.04) 1px, transparent 1px)`,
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
          <span style={{ color: accentColor }}>{breadcrumbLabel}</span>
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
            {highlightWord ? (
              <>
                {titleParts[0]}
                <span
                  style={{
                    background: `linear-gradient(135deg, ${accentColor} 0%, ${accentColorLight} 100%)`,
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  {highlightWord}
                </span>
                {titleParts[1]}
              </>
            ) : (
              title
            )}
          </h1>

          <p
            className="text-base md:text-xl font-medium mb-4 leading-relaxed"
            style={{ color: "rgba(255,255,255,0.8)" }}
          >
            {subtitle}
          </p>

          <p
            className="text-sm md:text-base leading-relaxed mb-10 max-w-2xl"
            style={{ color: "rgba(255,255,255,0.6)" }}
          >
            {description}
          </p>

          <Link
            href={primaryCtaHref}
            className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl font-bold text-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-2xl"
            style={{
              background: `linear-gradient(135deg, ${accentColor} 0%, ${accentColorLight} 100%)`,
              color: "#1a1a1a",
              boxShadow: `0 6px 28px rgba(0,0,0,0.25)`,
            }}
          >
            {primaryCtaLabel}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      <div
        className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none"
        style={{ background: "linear-gradient(to bottom, transparent, #ffffff)" }}
      />
    </section>
  );
}
