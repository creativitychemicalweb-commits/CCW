import type { Metadata } from "next";
import { ProductHeroSection } from "@/components/product/shared/product-hero-section";
import {
  ProductAccordionSection,
  type AccordionSectionData,
} from "@/components/product/shared/product-accordion-section";
import { ProductFAQSection } from "@/components/product/shared/product-faq-section";
import { ProductBottomCTA } from "@/components/product/shared/product-bottom-cta";
import { StickyContactBar } from "@/components/ui/sticky-contact-bar";

export const metadata: Metadata = {
  title: "Packaging Adhesives & Corrugation Gum | Creativity Chemical Solution",
  description:
    "Leading manufacturer of corrugation gum, pasting adhesives, flexo inks, and compostable bio-films for the packaging and box-making industry in India.",
};

const corrugationSection: AccordionSectionData = {
  sectionLabel: "Section 1",
  title: "Corrugation & Pasting Gums",
  subtitle:
    "Engineered adhesives that maximize Box Compression Test (BCT) values while ensuring warp-free, flat boards on high-speed lines.",
  imageSrc:
    "https://images.pexels.com/photos/6169668/pexels-photo-6169668.jpeg",
  imageAlt: "Corrugated cardboard manufacturing",
  imageCaption:
    "High-strength corrugation gum — the backbone of safe shipping boxes",
  imageRight: false,
  bgFrom: "#f0fdf4",
  bgTo: "#ecfdf5",
  accentColor: "#16a34a",
  borderColor: "#d1fae5",
  openBg: "#dcfce7",
  closedBg: "#f0fdf4",
  hoverBg: "#166534",
  tagColor: "#14532d",
  tagBg: "#bbf7d0",
  items: [
    {
      name: "Auto Plant Corrugation Gum (Hot)",
      spec: "20-28% Solids",
      summary:
        "High-shear stable starch-based adhesive for automated corrugators running at high speeds. Achieves 'Green Bond' strength — the flute holds before the adhesive fully cures.",
      points: [
        {
          label: "High-Speed Compatibility",
          detail:
            "Formulated for 150-200 m/min corrugators — does not thin under shear stress at the glue machine.",
        },
        {
          label: "Green Bond",
          detail:
            "Immediate fiber-tear bond strength on the corrugator allows the board to be cut and stacked without delamination.",
        },
        {
          label: "Warp Control",
          detail:
            "Balanced moisture profile on both sides of the board ensures flat, warp-free sheets — critical for automated box plants.",
        },
      ],
    },
    {
      name: "Manual Pasting Gum (Cold)",
      spec: "Long Open Time",
      summary:
        "Cold-water soluble adhesive for manual corrugation and small-scale box plants. Formulated with extended open time, allowing workers to apply and position the liner before the bond sets.",
      points: [
        {
          label: "Cold Water Soluble",
          detail:
            "No cooking required — dissolves instantly in cold water, reducing energy costs and setup time.",
        },
        {
          label: "Extended Open Time",
          detail:
            "5-8 minute working time allows manual positioning of medium and liner before pressing.",
        },
        {
          label: "Strong Final Bond",
          detail:
            "Despite easy application, final bond strength achieves fiber-tear on all common liner and flute papers.",
        },
      ],
    },
    {
      name: "Flap Pasting Adhesive",
      spec: "Instant Set",
      summary:
        "High-solids, fast-setting adhesive for the final box assembly step — gluing the manufacturer's joint and folding flaps. Sets in 10-30 seconds for high-speed gluing machines.",
      points: [
        {
          label: "10-30 Second Set Time",
          detail:
            "Critical for automated gluing lines — allows immediate stacking and palletizing without temporary holding.",
        },
        {
          label: "Fiber-Tear Bond",
          detail:
            "The paper substrate will fail before the adhesive bond — exceeding all standard packaging strength tests.",
        },
        {
          label: "Water-Based Safety",
          detail:
            "Non-toxic, toluene-free formulation — safe for food and pharmaceutical packaging applications.",
        },
      ],
    },
  ],
};

const coatingsSection: AccordionSectionData = {
  sectionLabel: "Section 2",
  title: "Specialty Coatings & Inks",
  subtitle:
    "Functional performance beyond bonding — waterproofing, lamination, and vibrant flexographic printing.",
  imageSrc:
    "https://images.pexels.com/photos/5416022/pexels-photo-5416022.jpeg",
  imageAlt: "Packaging printing and coating",
  imageCaption:
    "High-opacity flexo inks for brand-quality packaging printing",
  imageRight: true,
  bgFrom: "#f8fafc",
  bgTo: "#f1f5f9",
  accentColor: "#0d9488",
  borderColor: "#ccfbf1",
  openBg: "#ccfbf1",
  closedBg: "#f0fdfa",
  hoverBg: "#0f766e",
  tagColor: "#134e4a",
  tagBg: "#ccfbf1",
  items: [
    {
      name: "Lamination Adhesives",
      spec: "Water-Based",
      summary:
        "Aqueous lamination adhesives for bonding paper, foil, and film layers together. Water-based formulation meets food safety standards and environmental regulations.",
      points: [
        {
          label: "Food Safe",
          detail:
            "Water-based, toluene-free and solvent-free — compliant for indirect food contact packaging (biscuits, cereals, FMCG).",
        },
        {
          label: "High Bond Strength",
          detail:
            "Excellent adhesion to paper, aluminum foil, BOPP, and PE films — withstands printing and converting operations.",
        },
        {
          label: "Heat Resistance",
          detail:
            "Bonds remain intact during hot-fill applications and sterilization processes.",
        },
      ],
    },
    {
      name: "Paper Bag Adhesive",
      spec: "Rapid Setting",
      summary:
        "High-speed adhesive for multi-wall paper bag manufacture — cement bags, flour sacks, and industrial packaging. Rapid setting allows high-speed bagmaking without manual hold.",
      points: [
        {
          label: "High-Speed Bag Making",
          detail:
            "Sets in under 5 seconds on bag-making machines running at 60+ bags per minute.",
        },
        {
          label: "Bottom and Valve Sealing",
          detail:
            "Formulated for both the bag bottom fold and valve patch bonding in open-mouth and valve bags.",
        },
        {
          label: "Fill-Ready Strength",
          detail:
            "Bags can be filled immediately after manufacture without risk of seam failure.",
        },
      ],
    },
    {
      name: "Flexographic Inks",
      spec: "Low VOC",
      summary:
        "Water-based flexo inks for single and multi-color printing on corrugated boards and paper bags. High opacity with vibrant color reproduction and fast drying.",
      points: [
        {
          label: "High Opacity",
          detail:
            "Full coverage on Kraft liner and recycled boards — bright, brand-consistent colors even on brown substrates.",
        },
        {
          label: "Fast Drying",
          detail:
            "Air-drying in under 30 seconds on most substrates — suitable for inline printing on corrugators.",
        },
        {
          label: "Rub Resistance",
          detail:
            "High abrasion resistance prevents ink transfer during stacking, transit, and handling.",
        },
      ],
    },
  ],
};

const bioFilmsSection: AccordionSectionData = {
  sectionLabel: "Section 3",
  title: "Bio-Based & Sustainable Films",
  subtitle:
    "Meeting the plastic-free mandate with compostable starch films and bio-polymer compounds for cutlery and trays.",
  imageSrc:
    "https://images.pexels.com/photos/5591581/pexels-photo-5591581.jpeg",
  imageAlt: "Biodegradable packaging materials",
  imageCaption:
    "Compostable starch films — the future of sustainable packaging",
  imageRight: false,
  bgFrom: "#f0fdf4",
  bgTo: "#dcfce7",
  accentColor: "#16a34a",
  borderColor: "#d1fae5",
  openBg: "#dcfce7",
  closedBg: "#f0fdf4",
  hoverBg: "#166534",
  tagColor: "#14532d",
  tagBg: "#bbf7d0",
  items: [
    {
      name: "Biopolymer Starch Compound",
      spec: "ASTM D6400",
      summary:
        "Thermoplastic starch (TPS) compound that processes on standard film extrusion and blow moulding equipment. Certified compostable to ASTM D6400 and EN 13432 standards.",
      points: [
        {
          label: "Standard Equipment Compatible",
          detail:
            "Processes on existing LDPE/LLDPE blown film lines with minor temperature adjustments — no new capital investment.",
        },
        {
          label: "Certified Compostable",
          detail:
            "Breaks down in industrial composting conditions within 90 days — meets EU and US plastic-free legislation.",
        },
        {
          label: "Customizable Properties",
          detail:
            "Blend ratios can be adjusted for film gauge, clarity, and mechanical strength requirements.",
        },
      ],
    },
    {
      name: "Rigidity Enhancer for Cutlery",
      spec: "Heat Stable",
      summary:
        "Starch-based additive blended with PBAT or PLA to create rigid, heat-stable compounds for moulded cutlery, trays, and food service ware.",
      points: [
        {
          label: "Heat Resistance",
          detail:
            "Maintains rigidity up to 80°C — suitable for hot food service applications (soup, rice, hot beverages).",
        },
        {
          label: "Cost Reduction",
          detail:
            "Our bio-starch compound replaces 20-30% of expensive PLA content, reducing finished product cost significantly.",
        },
        {
          label: "Biodegradable",
          detail:
            "Fully compostable in industrial composting — meets extended producer responsibility requirements.",
        },
      ],
    },
    {
      name: "Moisture Resistant Pasting Powder",
      spec: "Humidity Shield",
      summary:
        "Modified starch-based coating powder that, when applied and dried, creates a hydrophobic barrier on the board surface — protecting against humidity weakening box strength.",
      points: [
        {
          label: "BCT Protection",
          detail:
            "Boxes treated with moisture-resistant sizing retain 70-80% of their dry BCT even in high humidity (85% RH) conditions.",
        },
        {
          label: "Export Applications",
          detail:
            "Critical for produce boxes, refrigerated transport boxes, and sea freight where moisture exposure is unavoidable.",
        },
        {
          label: "Cost vs. Wax",
          detail:
            "Provides acceptable moisture resistance at significantly lower cost than wax coating and is recyclable.",
        },
      ],
    },
  ],
};

const faqs = [
  {
    question:
      "What is the difference between hot and cold corrugation gum?",
    answer:
      "Hot gum (Auto Plant) is cooked and used on steam-heated corrugators for high-speed production — it bonds instantly on contact with the hot flute. Cold gum dissolves in cold water and is for manual or semi-automatic plants where no steam heating is available. Both achieve fiber-tear bond strength.",
  },
  {
    question:
      "Is your adhesive food safe for direct food contact packaging?",
    answer:
      "Our standard gums are food-safe for indirect contact (outer boxes, trays not touching food). For direct food contact applications (e.g., trays for fresh produce), we can supply specially formulated food-grade adhesives. Please specify your application.",
  },
  {
    question:
      "Can the biopolymer film replace standard LDPE bags entirely?",
    answer:
      "For single-use carry bags and shopping bags, yes — our bio-film can replace LDPE on the same equipment. For heavy-duty industrial sacks (cement, fertilizer), we recommend a hybrid approach. Our team will assess your specific application.",
  },
  {
    question:
      "What is the BCT improvement from using your corrugation gum versus standard gum?",
    answer:
      "Customers typically report 8-15% improvement in BCT when switching from generic gum to our high-solids formulation, primarily due to better glue line coverage and improved fiber penetration.",
  },
];

export default function SustainablePackagingSolutionsPage() {
  return (
    <>
      <StickyContactBar />

      <main>
        <ProductHeroSection
          title="The Future of Packaging:"
          highlightWord="Stronger, Greener"
          subtitle="Complete Corrugation & Biodegradable Packaging Solutions."
          description="From Auto Plant Corrugation Gums to Compostable Bio-Films — Creativity Chemical Solution provides the full adhesive and packaging ecosystem. Increase BCT, reduce warp, and meet your sustainability targets."
          imageSrc="/images/category-packaging.webp"
          imageAlt="Sustainable packaging solutions"
          primaryCtaLabel="Get Corrugation Quote"
          primaryCtaHref="/contact?type=quote&category=packaging"
          accentColor="#16a34a"
          accentColorLight="#4ade80"
          overlayFrom="rgba(5,46,22,0.88)"
          overlayMid="rgba(5,46,22,0.72)"
          overlayTo="rgba(5,46,22,0.38)"
          breadcrumbLabel="Sustainable Packaging"
          breadcrumbSlug="sustainable-packaging-solutions"
        />

        <ProductAccordionSection section={corrugationSection} />
        <ProductAccordionSection section={coatingsSection} />
        <ProductAccordionSection section={bioFilmsSection} />

        <ProductFAQSection faqs={faqs} />

        <ProductBottomCTA
          category="packaging"
          ctaHref="/contact?type=quote&category=packaging"
          whatsappText="Hi, I'm interested in your Sustainable Packaging Solutions (corrugation gum / bio-films). Please send me details."
        />
      </main>
    </>
  );
}
