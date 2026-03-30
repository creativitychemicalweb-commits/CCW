import { Sprout, Factory, FlaskConical, ShieldCheck, Truck } from "lucide-react";

const usps = [
  {
    icon: Sprout,
    title: "Farm-to-Factory Traceability",
    description:
      "We source maize and tapioca from trusted farmers in Tamil Nadu, ensuring strict quality control from the soil up. Full batch traceability on every consignment.",
    color: "#16a34a",
    bg: "rgba(22,163,74,0.08)",
  },
  {
    icon: Factory,
    title: "Integrated Manufacturing",
    description:
      "From Maize Starch to Liquid Glucose, our integrated plant ensures zero cross-contamination and a consistent, reliable supply with no third-party processing.",
    color: "#0d9488",
    bg: "rgba(13,148,136,0.08)",
  },
  {
    icon: FlaskConical,
    title: "Custom Formulation",
    description:
      "Need a specific DE value for your glucose? A particular viscosity for your starch? Our R&D team in Coimbatore tailors technical specifications to your exact requirements.",
    color: "#d97706",
    bg: "rgba(217,119,6,0.08)",
  },
  {
    icon: ShieldCheck,
    title: "Regulatory Compliance",
    description:
      "All products are FSSAI compliant, Halal/Kosher certified, and manufactured under strict GMP (Good Manufacturing Practices) standards — ready for export.",
    color: "#dc2626",
    bg: "rgba(220,38,38,0.08)",
  },
  {
    icon: Truck,
    title: "Supply Chain Robustness",
    description:
      "With warehouses in both Salem and Coimbatore, we guarantee Just-In-Time (JIT) delivery for the food industry, where freshness and continuity are non-negotiable.",
    color: "#7c3aed",
    bg: "rgba(124,58,237,0.08)",
  },
];

interface FAQ {
  question: string;
  answer: string;
}

interface UspAndFaqProps {
  faqs: FAQ[];
}

export function UspAndFaq({ faqs }: UspAndFaqProps) {
  return (
    <>
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span
              className="inline-block text-xs font-bold uppercase tracking-widest mb-3 px-3 py-1.5 rounded-full"
              style={{ background: "rgba(22,163,74,0.1)", color: "#15803d" }}
            >
              Why Choose Us
            </span>
            <h2
              className="text-3xl md:text-4xl font-extrabold mb-4"
              style={{ color: "#14532d" }}
            >
              5 Reasons to Partner with Us
            </h2>
            <p className="text-slate-500 text-base leading-relaxed">
              A manufacturer you can build your supply chain on — quality,
              compliance, and reliability built into every batch.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {usps.map((usp, i) => {
              const Icon = usp.icon;
              return (
                <div
                  key={usp.title}
                  className="rounded-2xl p-6 border flex flex-col items-start gap-4 relative overflow-hidden"
                  style={{
                    borderColor: `${usp.color}25`,
                    background: usp.bg,
                  }}
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: `${usp.color}18` }}
                  >
                    <Icon className="h-5 w-5" style={{ color: usp.color }} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span
                        className="text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center flex-shrink-0"
                        style={{ background: usp.color, color: "#fff" }}
                      >
                        {i + 1}
                      </span>
                      <h3 className="text-sm font-extrabold text-slate-800 leading-tight">
                        {usp.title}
                      </h3>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed">{usp.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section
        className="py-20"
        style={{
          background: "linear-gradient(160deg, #f0fdf4 0%, #f0fdfa 100%)",
        }}
      >
        <div className="container mx-auto px-4 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span
              className="inline-block text-xs font-bold uppercase tracking-widest mb-3 px-3 py-1.5 rounded-full"
              style={{ background: "rgba(13,148,136,0.1)", color: "#0d9488" }}
            >
              FAQ
            </span>
            <h2
              className="text-3xl md:text-4xl font-extrabold mb-4"
              style={{ color: "#134e4a" }}
            >
              Frequently Asked Questions
            </h2>
            <p className="text-slate-500 text-base leading-relaxed">
              Answers to the questions our food industry clients ask most.
            </p>
          </div>

          <div className="columns-1 md:columns-2 gap-6 max-w-5xl mx-auto">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="break-inside-avoid mb-6 rounded-2xl border bg-white p-6"
                style={{
                  borderColor: "rgba(13,148,136,0.15)",
                  boxShadow: "0 2px 16px rgba(13,148,136,0.06)",
                }}
              >
                <div className="flex items-start gap-3 mb-3">
                  <span
                    className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-extrabold flex-shrink-0 mt-0.5"
                    style={{
                      background: "rgba(13,148,136,0.12)",
                      color: "#0d9488",
                    }}
                  >
                    Q
                  </span>
                  <h3 className="text-sm font-bold text-slate-800 leading-snug">
                    {faq.question}
                  </h3>
                </div>
                <div className="flex items-start gap-3">
                  <span
                    className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-extrabold flex-shrink-0"
                    style={{
                      background: "rgba(22,163,74,0.1)",
                      color: "#16a34a",
                    }}
                  >
                    A
                  </span>
                  <p className="text-sm text-slate-600 leading-relaxed">{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
