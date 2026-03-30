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
  title: "Bio-Based Polymers & Compostable Films | Creativity Chemical Solution",
  description:
    "India's leading manufacturer of thermoplastic starch compounds, compostable bio-films, and PBAT/PLA blends. Drop-in replacement for LDPE. ASTM D6400 certified.",
};

const starchResinsSection: AccordionSectionData = {
  sectionLabel: "Section 1",
  title: "Bio-Based Starch Resins",
  subtitle:
    "Modifying natural starches to behave like thermoplastics — compostable, processable, and performance-matched to conventional plastics.",
  imageSrc:
    "https://images.pexels.com/photos/3735747/pexels-photo-3735747.jpeg",
  imageAlt: "Bio-polymer granules",
  imageCaption:
    "Thermoplastic starch compounds — sustainable replacements for conventional plastics",
  imageRight: false,
  bgFrom: "#ecfdf5",
  bgTo: "#d1fae5",
  accentColor: "#059669",
  borderColor: "#a7f3d0",
  openBg: "#d1fae5",
  closedBg: "#ecfdf5",
  hoverBg: "#065f46",
  tagColor: "#064e3b",
  tagBg: "#a7f3d0",
  items: [
    {
      name: "Tapioca-Based TPS (Flexible)",
      spec: "For Films & Bags",
      summary:
        "Thermoplastic starch derived from cassava tubers. High amylopectin content delivers excellent elongation and flexibility — ideal for flexible packaging films and single-use bags.",
      points: [
        {
          label: "High Elongation",
          detail:
            ">300% elongation at break — comparable to LLDPE. Suitable for blown film and cast film processes.",
        },
        {
          label: "Oxygen Barrier",
          detail:
            "Inherently better oxygen barrier than LDPE at low humidity — ideal for fresh produce packaging that requires some breathability.",
        },
        {
          label: "Certified Compostable",
          detail:
            "Breaks down in certified industrial composting within 30-90 days. Passes EN 13432 and ASTM D6400 tests.",
        },
      ],
    },
    {
      name: "Maize-Based TPS (Rigid)",
      spec: "For Cutlery & Trays",
      summary:
        "Thermoplastic starch from maize with high amylose content. Forms a rigid, heat-stable material when blended with PBAT — ideal for single-use food service items.",
      points: [
        {
          label: "Heat Stability",
          detail:
            "Maintains rigidity up to 80°C — handles hot soups, rice, and beverages without deforming.",
        },
        {
          label: "LDPE Property Match",
          detail:
            "Flexural modulus of 25-35 MPa rivals LDPE — provides the same user experience as conventional plastic cutlery.",
        },
        {
          label: "Carbon Footprint",
          detail:
            "Up to 60% reduction in carbon footprint vs. virgin LDPE, with full end-of-life composability.",
        },
      ],
    },
    {
      name: "PBAT/PLA Blend Compounds",
      spec: "Custom Blend",
      summary:
        "Pre-compounded blends of our TPS with PBAT (flexible) or PLA (rigid) for customers who need certified compostable performance with optimized mechanical properties.",
      points: [
        {
          label: "Optimized Properties",
          detail:
            "Blend ratios are customized for your application — we balance cost, strength, and degradation rate.",
        },
        {
          label: "Drop-In Replacement",
          detail:
            "Processes on standard extruders and injection moulding machines without modification.",
        },
        {
          label: "Regulatory Ready",
          detail:
            "All blend formulations come with REACH compliance data and Halogen-Free certification for EU export.",
        },
      ],
    },
  ],
};

const processAidsSection: AccordionSectionData = {
  sectionLabel: "Section 2",
  title: "Process Aids & Modifiers",
  subtitle:
    "Ensuring smooth machine operation, reduced cycle times, and compatibility of bio-based compounds with existing processing lines.",
  imageSrc:
    "https://images.pexels.com/photos/3862130/pexels-photo-3862130.jpeg",
  imageAlt: "Polymer processing equipment",
  imageCaption:
    "Process aids — ensuring bio-compounds run smoothly on existing equipment",
  imageRight: true,
  bgFrom: "#f0fdf4",
  bgTo: "#ecfdf5",
  accentColor: "#059669",
  borderColor: "#a7f3d0",
  openBg: "#d1fae5",
  closedBg: "#ecfdf5",
  hoverBg: "#065f46",
  tagColor: "#064e3b",
  tagBg: "#a7f3d0",
  items: [
    {
      name: "White Dextrin",
      spec: "Flow Modifier",
      summary:
        "A thermally converted starch that acts as a processing flow modifier and plasticizer in TPS compounds. Reduces melt viscosity for smoother extrusion at lower temperatures.",
      points: [
        {
          label: "Viscosity Reduction",
          detail:
            "Lowers melt viscosity by 15-25% — allowing faster extrusion speeds and shorter cycle times on injection moulding machines.",
        },
        {
          label: "Temperature Reduction",
          detail:
            "Allows processing at 10-15°C lower temperatures — reducing thermal degradation of starch and saving energy.",
        },
        {
          label: "Anti-Blocking",
          detail:
            "Reduces surface tack in wound film rolls, preventing blocking (layers sticking together) during storage.",
        },
      ],
    },
    {
      name: "Carboxymethyl Starch (CMS)",
      spec: "PBAT Compatibilizer",
      summary:
        "An ionic starch derivative that improves compatibility between hydrophilic starch and hydrophobic polyesters (PBAT, PLA) — acting as a surfactant at the interface between the two polymer phases.",
      points: [
        {
          label: "Phase Compatibility",
          detail:
            "Reduces phase separation between starch and polyester, creating a more uniform, stronger blend microstructure.",
        },
        {
          label: "Improved Tensile Properties",
          detail:
            "CMS-compatibilized blends show 20-30% improvement in tensile strength vs. uncompatibilized blends.",
        },
        {
          label: "Moisture Resistance",
          detail:
            "Esterification of starch reduces its inherent hydrophilicity — improving moisture resistance of finished films.",
        },
      ],
    },
    {
      name: "Glycerol Plasticizer Grade",
      spec: "Softener",
      summary:
        "Food-grade glycerol used as a primary plasticizer for thermoplastic starch. Disrupts starch crystallinity, allowing it to flow and be processed like a thermoplastic above the glass transition temperature.",
      points: [
        {
          label: "Essential Plasticizer",
          detail:
            "Without glycerol, starch would degrade before melting — glycerol is the key enabler of TPS processing.",
        },
        {
          label: "Flexible Film Production",
          detail:
            "Higher glycerol content produces softer, more flexible films. Lower content produces stiffer sheet for thermoforming.",
        },
        {
          label: "Bio-Based",
          detail:
            "Derived from biodiesel production — fully bio-based and REACH compliant for eco-label certification.",
        },
      ],
    },
  ],
};

const faqs = [
  {
    question:
      "Do I need special machinery to process your bio-polymer compounds?",
    answer:
      "No. Our TPS compounds are designed as drop-in replacements. They process on standard blown film extruders, cast film lines, and injection moulding machines used for LDPE/PP — requiring only minor temperature adjustments. We provide a processing guide with every product.",
  },
  {
    question:
      "What is the degradation time in home composting vs. industrial composting?",
    answer:
      "In certified industrial composting (58-60°C, >60% humidity), our films break down in 30-90 days. Home composting takes significantly longer — typically 6-12 months depending on conditions. Our products are certified for industrial composting. For home compostable certification, we offer specific formulations.",
  },
  {
    question: "Are the bio-polymer compounds food safe?",
    answer:
      "Yes. Our compounds are made from food-grade starch sources (tapioca and maize) and food-grade plasticizers. They meet FSSAI, EU food contact regulations (Regulation EC 10/2011), and FDA standards for food contact applications.",
  },
  {
    question: "How does cost compare to conventional LDPE?",
    answer:
      "Our TPS compounds are currently priced 20-30% higher than virgin LDPE. However, when factoring in plastic tax compliance (EPR), reduced packaging waste fees, and premium brand positioning, the total cost of ownership is competitive. Our prices are 20% lower than imported certified bio-polymers.",
  },
];

export default function BioPolymersPage() {
  return (
    <>
      <StickyContactBar />

      <main>
        <ProductHeroSection
          title="The Future is Bio-Based:"
          highlightWord="High-Performance"
          subtitle="Sustainable Polymers That Rival Traditional Plastics."
          description="Creativity Chemical Solution bridges environmental responsibility and industrial performance. Our Thermoplastic Starch (TPS) and Bio-Polymer Compounds process on your existing machinery while meeting global compostability standards."
          imageSrc="/images/category-biopolymers.webp"
          imageAlt="Bio-based polymer compounds"
          primaryCtaLabel="Request Pilot Kit"
          primaryCtaHref="/contact?type=pilot&category=biopolymers"
          accentColor="#059669"
          accentColorLight="#34d399"
          overlayFrom="rgba(2,44,34,0.88)"
          overlayMid="rgba(2,44,34,0.72)"
          overlayTo="rgba(2,44,34,0.38)"
          breadcrumbLabel="Bio Polymers"
          breadcrumbSlug="bio-polymers"
        />

        <ProductAccordionSection section={starchResinsSection} />

        <ProductAccordionSection section={processAidsSection} />

        <ProductFAQSection faqs={faqs} />

        <ProductBottomCTA
          category="bio-polymer compounds"
          ctaHref="/contact?type=pilot&category=biopolymers"
          whatsappText="Hi, I am interested in your Bio-Polymer / TPS compounds. Please share details."
        />
      </main>
    </>
  );
}
