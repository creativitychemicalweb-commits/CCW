"use client";

import Link from "next/link";
import { ArrowRight, Phone, MessageCircle, Package } from "lucide-react";

interface ProductBottomCTAProps {
  category: string;
  ctaHref: string;
  whatsappText: string;
}

export function ProductBottomCTA({ category, ctaHref, whatsappText }: ProductBottomCTAProps) {
  const actions = [
    {
      icon: Package,
      label: "Request a Sample",
      description: `Get a free ${category} sample delivered to your facility`,
      href: ctaHref,
      style: "primary" as const,
    },
    {
      icon: Phone,
      label: "Call Our Specialist",
      description: "Speak directly with a product expert",
      href: "tel:+919842478555",
      style: "outline" as const,
    },
    {
      icon: MessageCircle,
      label: "WhatsApp Inquiry",
      description: "Quick response on business days within 4 hours",
      href: `https://wa.me/919842478555?text=${encodeURIComponent(whatsappText)}`,
      style: "outline" as const,
    },
  ];

  return (
    <section
      className="py-24 relative overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #0f766e 0%, #0d9488 40%, #14532d 100%)",
      }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.05) 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      />
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(255,255,255,0.08) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />
      <div
        className="absolute bottom-0 left-0 w-80 h-80 rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(20,83,45,0.3) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      <div className="container mx-auto px-4 lg:px-12 relative z-10">
        <div className="max-w-4xl mx-auto text-center mb-14">
          <span
            className="inline-block text-xs font-bold uppercase tracking-widest mb-5 px-3 py-1.5 rounded-full"
            style={{
              background: "rgba(255,255,255,0.15)",
              color: "#ffffff",
              border: "1px solid rgba(255,255,255,0.3)",
            }}
          >
            Partner with Us
          </span>
          <h2
            className="font-extrabold tracking-tight mb-6 text-white leading-tight"
            style={{ fontSize: "clamp(2rem, 4.5vw, 3.5rem)" }}
          >
            Partner with Creativity Chemical
            <br />
            <span
              style={{
                background: "linear-gradient(135deg, #bbf7d0 0%, #6ee7b7 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Solution Today.
            </span>
          </h2>
          <p
            className="text-base md:text-lg leading-relaxed max-w-2xl mx-auto"
            style={{ color: "rgba(255,255,255,0.8)" }}
          >
            Join 500+ manufacturers across India who rely on our products to deliver
            consistent quality. From a single sample to a JIT bulk-supply contract — our team is ready.
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-5 max-w-3xl mx-auto">
          {actions.map((action) => {
            const Icon = action.icon;
            const isExternal = action.href.startsWith("http") || action.href.startsWith("tel:");
            const Tag = isExternal ? "a" : Link;
            const extraProps = isExternal
              ? { href: action.href, target: "_blank", rel: "noopener noreferrer" }
              : { href: action.href };

            return (
              <Tag
                key={action.label}
                {...(extraProps as any)}
                className="rounded-2xl p-5 text-center border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl cursor-pointer flex flex-col items-center gap-3"
                style={
                  action.style === "primary"
                    ? {
                        background: "rgba(255,255,255,0.95)",
                        borderColor: "transparent",
                        color: "#0f766e",
                        boxShadow: "0 6px 24px rgba(0,0,0,0.15)",
                      }
                    : {
                        background: "rgba(255,255,255,0.1)",
                        borderColor: "rgba(255,255,255,0.25)",
                        color: "#ffffff",
                        backdropFilter: "blur(8px)",
                      }
                }
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{
                    background:
                      action.style === "primary"
                        ? "rgba(15,118,110,0.1)"
                        : "rgba(255,255,255,0.15)",
                  }}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-bold">{action.label}</p>
                  <p
                    className="text-xs mt-0.5 leading-relaxed"
                    style={{
                      color:
                        action.style === "primary"
                          ? "rgba(15,118,110,0.7)"
                          : "rgba(255,255,255,0.6)",
                    }}
                  >
                    {action.description}
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 opacity-60 mt-auto" />
              </Tag>
            );
          })}
        </div>
      </div>
    </section>
  );
}
