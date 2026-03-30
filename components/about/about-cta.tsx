import Link from "next/link";
import { ArrowRight, MessageCircle, Package } from "lucide-react";
import { Button } from "@/components/ui/button";

export function AboutCta() {
  return (
    <section
      className="py-24"
      style={{ background: "linear-gradient(150deg, #f0fdf4 0%, #ccfbf1 60%, #e0f2fe 100%)" }}
    >
      <div className="container mx-auto px-6 lg:px-12">
        <div className="max-w-4xl mx-auto text-center">

          <span
            className="inline-block font-semibold text-xs uppercase tracking-widest mb-5"
            style={{ color: "#0d9488" }}
          >
            Partner With Us
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-deep-blue mb-6 leading-tight">
            We Don't Just Supply Products —{" "}
            <span style={{ color: "#0d9488" }}>We Forge Partnerships</span>
          </h2>
          <p className="text-lg text-charcoal-gray max-w-3xl mx-auto leading-relaxed mb-10">
            By understanding your challenges, developing tailored solutions, and delivering with
            unwavering reliability, we help industries thrive in a sustainable future.
            Join 500+ clients across India who trust Creativity Chemical Solution for their
            most critical manufacturing inputs.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button
              asChild
              size="lg"
              className="px-8 py-6 text-base font-semibold rounded-xl transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
              style={{
                background: "linear-gradient(135deg, #0d9488 0%, #16a34a 100%)",
                color: "#fff",
                boxShadow: "0 6px 28px rgba(13,148,136,0.35)",
                border: "none",
              }}
            >
              <Link href="/products">
                <Package className="mr-2 h-5 w-5" />
                Explore Our Products
              </Link>
            </Button>

            <Button
              asChild
              variant="outline"
              size="lg"
              className="px-8 py-6 text-base font-semibold rounded-xl transition-all duration-300 hover:-translate-y-0.5"
              style={{
                border: "1.5px solid rgba(13,148,136,0.4)",
                color: "#0d9488",
                background: "rgba(255,255,255,0.75)",
                backdropFilter: "blur(10px)",
              }}
            >
              <Link href="#contact">
                <MessageCircle className="mr-2 h-5 w-5" />
                Get in Touch
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: "500+", label: "Clients Across India" },
              { value: "12+", label: "Years of Expertise" },
              { value: "20+", label: "Product SKUs" },
              { value: "Pan-India", label: "Dealer Network" },
            ].map((s) => (
              <div
                key={s.label}
                className="rounded-xl py-5 px-4 text-center"
                style={{
                  background: "rgba(255,255,255,0.7)",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(13,148,136,0.2)",
                }}
              >
                <div className="text-2xl font-bold mb-1" style={{ color: "#0d9488" }}>{s.value}</div>
                <div className="text-xs font-medium uppercase tracking-wider text-charcoal-gray">{s.label}</div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
