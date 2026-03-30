import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

const industryHighlights = [
  {
    title: "Food & Pharmaceuticals",
    description:
      "Delivering safe, high-purity starches and liquid glucose for texture, stability, and nutritional excellence. Our food-grade ingredients meet stringent safety benchmarks for human consumption.",
    products: ["Maize Starch", "Tapioca Starch", "Liquid Glucose", "Pre-Gelatinized Starch"],
    image: "/images/category-food.webp",
    slug: "food-grade-ingredients",
    accent: "#16a34a",
  },
  {
    title: "Packaging & Corrugation",
    description:
      "Engineering high-tack, moisture-resistant gums and eco-friendly adhesives for superior box and lamination strength. Optimized formulations that maximize BCT performance.",
    products: ["Corrugation Adhesive", "Lamination Gum", "Box Gum", "Stitching Gum"],
    image: "/images/category-packaging.webp",
    slug: "sustainable-packaging-solutions",
    accent: "#0d9488",
  },
  {
    title: "Industrial Chemicals",
    description:
      "Supplying foundational acids, alkalis, and specialty enzymes for heavy industry processing and effluent treatment. Reliable inputs for complex industrial processes.",
    products: ["Sulfuric Acid", "Hydrochloric Acid", "Caustic Soda", "Industrial Enzymes"],
    image: "/images/category-industrial.webp",
    slug: "industrial-chemicals",
    accent: "#0d9488",
  },
  {
    title: "Paper Industry",
    description:
      "Enhancing pulping, sizing, and finishing processes with specialized chemical aids. Our paper chemicals improve strength, printability, and surface quality.",
    products: ["Surface Sizing Starch", "Wet Strength Agents", "Retention Aids", "Optical Brighteners"],
    image: "/images/category-paper.webp",
    slug: "paper-industrial-solutions",
    accent: "#16a34a",
  },
  {
    title: "Textile Auxiliaries",
    description:
      "Improving warp sizing, finishing, and dyeing processes with high-performance textile chemicals that enhance fabric strength and quality.",
    products: ["Warp Sizing Starch", "Textile Adhesives", "Desizing Enzymes", "Finishing Agents"],
    image: "/images/category-textile.webp",
    slug: "textile-sizing-solutions",
    accent: "#16a34a",
  },
  {
    title: "Biopolymers & Sustainability",
    description:
      "Pioneering the shift to bio-based materials with our biopolymer range — helping manufacturers reduce their carbon footprint while meeting performance requirements.",
    products: ["Modified Starch Biopolymers", "Bio-PLA Additives", "Compostable Binders", "Eco Coatings"],
    image: "/images/category-biopolymers.webp",
    slug: "bio-polymers",
    accent: "#0d9488",
  },
];

export function AboutIndustries() {
  return (
    <section
      className="py-20 md:py-24"
      style={{ background: "linear-gradient(180deg, #f0fdf4 0%, #ffffff 100%)" }}
    >
      <div className="container mx-auto px-6 lg:px-12 max-w-6xl">

        <div className="text-center mb-12">
          <span
            className="inline-block font-semibold text-xs uppercase tracking-widest mb-3"
            style={{ color: "#0d9488" }}
          >
            Industries We Serve
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-deep-blue mb-3">
            Core Industries We Elevate
          </h2>
          <p className="text-charcoal-gray max-w-2xl mx-auto text-base leading-relaxed">
            Our product expertise spans the full spectrum of India's manufacturing economy —
            from food processing to heavy industry. Each sector benefits from formulations
            engineered specifically for its challenges.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industryHighlights.map((industry) => (
            <Link
              key={industry.title}
              href={`/products/${industry.slug}`}
              className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col"
              style={{ border: "1px solid rgba(0,0,0,0.06)" }}
            >
              <div className="relative h-44 overflow-hidden">
                <Image
                  src={industry.image}
                  alt={industry.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div
                  className="absolute inset-0"
                  style={{ background: "linear-gradient(to top, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.1) 60%, transparent 100%)" }}
                />
                <div className="absolute bottom-3 left-4 right-4">
                  <h3 className="text-lg font-bold text-white">{industry.title}</h3>
                </div>
              </div>

              <div className="p-6 flex flex-col flex-1">
                <p className="text-sm text-charcoal-gray leading-relaxed mb-5 flex-1">
                  {industry.description}
                </p>

                <div className="mb-5">
                  <div className="text-xs font-semibold text-deep-blue uppercase tracking-wide mb-2">Key Products</div>
                  <div className="flex flex-wrap gap-1.5">
                    {industry.products.map((p) => (
                      <span
                        key={p}
                        className="text-xs px-2.5 py-1 rounded-full font-medium"
                        style={{
                          background: `${industry.accent}14`,
                          color: industry.accent,
                          border: `1px solid ${industry.accent}30`,
                        }}
                      >
                        {p}
                      </span>
                    ))}
                  </div>
                </div>

                <div
                  className="flex items-center gap-1.5 text-sm font-semibold group-hover:gap-2.5 transition-all duration-200"
                  style={{ color: industry.accent }}
                >
                  Explore Products <ArrowRight className="h-4 w-4" />
                </div>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}
