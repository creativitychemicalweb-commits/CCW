import type { Metadata } from "next";
import { ProductHeroSection } from "@/components/product/shared/product-hero-section";
import {
  ProductAccordionSection,
  AccordionSectionData,
} from "@/components/product/shared/product-accordion-section";
import { ProductFAQSection } from "@/components/product/shared/product-faq-section";
import { ProductBottomCTA } from "@/components/product/shared/product-bottom-cta";
import { StickyContactBar } from "@/components/ui/sticky-contact-bar";
import {
  generateFAQPageSchema,
  generateBreadcrumbSchema,
} from "@/lib/schema";

export const metadata: Metadata = {
  title: "Paper Mill Chemicals & Starch | Creativity Chemical Solution",
  description:
    "Leading supplier of wet-end starches, oxidized starch, surface sizing chemicals, biocides, and defoamers for the paper and board industry. Technical support included.",
};

const faqs = [
  {
    question:
      "What is the difference between Oxidized and Native Starch for paper?",
    answer:
      "Oxidized starch has a much lower viscosity at the same solid concentration, allowing deeper penetration into the paper surface at the size press. Native starch has higher viscosity and is used for internal wet-end strength addition. Both are critical — they serve different functions in the mill.",
  },
  {
    question:
      "Can your starches be used with 100% recycled fiber?",
    answer:
      "Yes, in fact our Native Tapioca Starch was specifically optimized for high-recycled-content furnishes. Recycled fibers have lower bonding potential, and our starch compensates by building the fiber network.",
  },
  {
    question:
      "What is the shelf life of Bleaching Powder / Sodium Hypochlorite?",
    answer:
      "These are reactive oxidizing agents. Bleaching Powder should be used within 3-4 months. Sodium Hypochlorite in liquid form degrades faster — within 1-2 months. We recommend ordering in quantities matched to your monthly consumption.",
  },
  {
    question:
      "Do you provide on-site technical support for dosage optimization?",
    answer:
      "Yes. Our mill technologists visit customer sites to run trials, optimize dosage levels, and measure performance improvements. This service is included for customers with supply contracts.",
  },
];

const accordionSections: AccordionSectionData[] = [
  {
    sectionLabel: "Section 1",
    title: "Wet End Additives",
    subtitle:
      "Building internal fiber-to-fiber bonding strength at the source for higher recycling rates and superior board quality.",
    imageSrc:
      "https://images.pexels.com/photos/5769139/pexels-photo-5769139.jpeg",
    imageAlt: "Paper mill wet end process",
    imageCaption: "Wet end chemistry — building strength from the inside out",
    imageRight: false,
    bgFrom: "#f0f9ff",
    bgTo: "#e0f2fe",
    accentColor: "#0369a1",
    borderColor: "#bae6fd",
    openBg: "#dbeafe",
    closedBg: "#f0f9ff",
    hoverBg: "#1e40af",
    tagColor: "#0c4a6e",
    tagBg: "#bae6fd",
    items: [
      {
        name: "Native Tapioca Starch",
        spec: "Burst Factor +",
        summary:
          "The primary internal strength additive. When added to the pulp furnish, it bonds to fibers during pressing and drying, dramatically improving Burst Factor (BF) and tensile strength in recycled paper boards.",
        points: [
          {
            label: "Burst Factor Improvement",
            detail:
              "Fills micro-voids between fibers, increasing inter-fiber hydrogen bonding — key for Kraft and Duplex boards.",
          },
          {
            label: "Recycled Pulp Reinforcement",
            detail:
              "Essential for mills running 70-100% recycled fiber where natural bonding potential is depleted.",
          },
          {
            label: "Cost-Effective",
            detail:
              "Locally sourced and processed — significantly cheaper than imported wet-end starches with equivalent performance.",
          },
        ],
      },
      {
        name: "Cationic Starch",
        spec: "Retention Aid",
        summary:
          "Positively charged starch that electrostatically bonds to negatively charged fibers, fillers, and fines. Acts as an internal retention aid, reducing loss of expensive fillers to the white water loop.",
        points: [
          {
            label: "Filler Retention",
            detail:
              "Retains calcium carbonate and kaolin clay fillers — directly reducing raw material costs per ton.",
          },
          {
            label: "Drainage Improvement",
            detail:
              "Flocculates fines and filler, speeding up drainage on the wire and reducing drying energy.",
          },
          {
            label: "Strength Boost",
            detail:
              "Dual benefit: retention aid AND strength additive in a single product.",
          },
        ],
      },
      {
        name: "Spray Starch",
        spec: "Ply Bonding",
        summary:
          "Applied between plies during the board-making process to bond individual layers. Critical for multi-ply Duplex and Triplex boards where ply delamination during converting is a major defect.",
        points: [
          {
            label: "Ply Bond Strength",
            detail:
              "Creates a permanent fiber-tear bond between layers — boards will tear before the ply separates.",
          },
          {
            label: "Flatness",
            detail:
              "Uniform application ensures even moisture distribution, preventing board warping during drying.",
          },
          {
            label: "Converting-Ready",
            detail:
              "High bond strength allows aggressive die-cutting and folding without delamination.",
          },
        ],
      },
    ],
  },
  {
    sectionLabel: "Section 2",
    title: "Surface Sizing & Coating",
    subtitle:
      "Perfecting printability, ink holdout, and surface strength for writing, printing, and specialty papers.",
    imageSrc:
      "https://images.pexels.com/photos/6368863/pexels-photo-6368863.jpeg",
    imageAlt: "Paper surface sizing process",
    imageCaption: "Surface sizing — creating the perfect printing canvas",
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
        name: "Oxidized Starch",
        spec: "Size Press",
        summary:
          "Chemically oxidized to achieve very low viscosity at high solid concentrations — penetrates the paper surface to form a dense, hydrophobic film that seals the sheet against ink feathering.",
        points: [
          {
            label: "Ink Holdout",
            detail:
              "Forms a tough, uniform film that prevents ink from bleeding along fiber channels — essential for sharp, vibrant printing.",
          },
          {
            label: "Cobb Value Reduction",
            detail:
              "Reduces water absorption (Cobb 60s value) dramatically — key for offset and inkjet printing papers.",
          },
          {
            label: "Surface Strength",
            detail:
              "Binds loose surface fibers, preventing paper dusting and picking on high-speed printing presses.",
          },
        ],
      },
      {
        name: "Optical Brighteners (OBA)",
        spec: "Whiteness",
        summary:
          "Fluorescent whitening agents that absorb UV light and re-emit it as visible blue light, increasing the perceived whiteness and brightness of the paper beyond 100% ISO.",
        points: [
          {
            label: "Brightness Improvement",
            detail:
              "Can increase ISO brightness by 8-15 points — meeting customer expectations for premium writing and printing papers.",
          },
          {
            label: "Cost-Effective Whitening",
            detail:
              "More economical than increasing TiO2 filler levels to achieve the same brightness target.",
          },
          {
            label: "Stable Performance",
            detail:
              "Our OBA grades are stable in the starch cook and size press conditions.",
          },
        ],
      },
      {
        name: "Sizing Chemicals",
        spec: "Water Resistance",
        summary:
          "Alkyl Ketene Dimer (AKD) and Alkenyl Succinic Anhydride (ASA) internal sizing agents that react with cellulose fibers to create a permanent hydrophobic barrier within the sheet.",
        points: [
          {
            label: "Permanent Sizing",
            detail:
              "Covalent bond with cellulose ensures sizing is not washed out in high humidity or wet-strength applications.",
          },
          {
            label: "Neutral pH Operation",
            detail:
              "Our AKD grades work at neutral to alkaline pH, compatible with Precipitated Calcium Carbonate (PCC) filling.",
          },
        ],
      },
    ],
  },
  {
    sectionLabel: "Section 3",
    title: "Process Aids & Water Treatment",
    subtitle:
      "Maintaining machine runnability, white water cleanliness, and efficient effluent treatment.",
    imageSrc:
      "https://images.pexels.com/photos/3826435/pexels-photo-3826435.jpeg",
    imageAlt: "Industrial water treatment",
    imageCaption: "Clean water systems — the foundation of efficient paper mills",
    imageRight: false,
    bgFrom: "#f0f9ff",
    bgTo: "#e0f2fe",
    accentColor: "#0369a1",
    borderColor: "#bae6fd",
    openBg: "#dbeafe",
    closedBg: "#f0f9ff",
    hoverBg: "#1e40af",
    tagColor: "#0c4a6e",
    tagBg: "#bae6fd",
    items: [
      {
        name: "Biocides & Slime Control",
        spec: "Machine Runnability",
        summary:
          "Microbiological contamination in the white water loop creates slime deposits that cause sheet breaks, holes, and odor. Our oxidative and non-oxidative biocides keep the system clean.",
        points: [
          {
            label: "Sheet Break Prevention",
            detail:
              "Slime deposits on rolls and felts cause sheet breaks — the single largest cause of production downtime in paper mills.",
          },
          {
            label: "Odor Elimination",
            detail:
              "Sulfate-reducing bacteria create H2S odor. Biocide treatment eliminates this issue in recycled paper operations.",
          },
          {
            label: "Felt & Wire Protection",
            detail:
              "Prevents biological fouling of expensive paper machine clothing.",
          },
        ],
      },
      {
        name: "Defoamers",
        spec: "Foam Control",
        summary:
          "Silicone and mineral oil-based defoamers that instantly collapse foam in the headbox, saveall, and stock preparation — preventing sheet quality defects and overflow losses.",
        points: [
          {
            label: "Headbox Foam",
            detail:
              "Foam in the headbox creates air bubbles in the sheet — visible as pinholes and weak spots.",
          },
          {
            label: "Saveall Efficiency",
            detail:
              "Foam prevents proper fiber recovery in the saveall, increasing raw material loss.",
          },
          {
            label: "Stock Preparation",
            detail:
              "Controls foam in pulpers and screens, improving capacity and reducing spillage.",
          },
        ],
      },
      {
        name: "Coagulants & Flocculants",
        spec: "ETP",
        summary:
          "Inorganic coagulants and polyelectrolyte flocculants for efficient clarification of raw process water and effluent treatment plant (ETP) operation.",
        points: [
          {
            label: "Fiber Recovery",
            detail:
              "Coagulate fine fiber and filler particles from white water for recovery and reuse — reducing raw material consumption.",
          },
          {
            label: "ETP Compliance",
            detail:
              "Ensure treated effluent meets TNPCB/CPCB discharge standards for COD, BOD, and TSS.",
          },
          {
            label: "Sludge Dewatering",
            detail:
              "Flocculants improve sludge cake dryness, reducing disposal costs.",
          },
        ],
      },
    ],
  },
];

export default function PaperIndustrialSolutionsPage() {
  const baseUrl = "https://creativitychemical.com";

  const faqSchema = generateFAQPageSchema(
    faqs.map((f) => ({ question: f.question, answer: f.answer }))
  );

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: `${baseUrl}/` },
    { name: "Products", url: `${baseUrl}/products` },
    {
      name: "Paper Industrial Solutions",
      url: `${baseUrl}/products/paper-industrial-solutions`,
    },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <StickyContactBar />

      <main>
        <ProductHeroSection
          title="Precision Paper Engineering"
          subtitle="Optimizing Mill Efficiency from Pulper to Reel."
          description="Creativity Chemical Solution delivers modified starches, sizing chemicals, and process aids designed to combat rising energy costs and raw material volatility in paper mills."
          imageSrc="/images/category-paper.webp"
          imageAlt="Paper mill industrial solutions"
          breadcrumbLabel="Paper Industrial Solutions"
          breadcrumbSlug="paper-industrial-solutions"
          primaryCtaLabel="Schedule Mill Trial"
          primaryCtaHref="/contact?type=trial&category=paper"
          accentColor="#0369a1"
          accentColorLight="#38bdf8"
          overlayFrom="rgba(3,38,61,0.88)"
          overlayMid="rgba(3,38,61,0.72)"
          overlayTo="rgba(3,38,61,0.38)"
        />

        {accordionSections.map((section) => (
          <ProductAccordionSection key={section.sectionLabel} section={section} />
        ))}

        <ProductFAQSection
          faqs={faqs}
          accentColor="#0369a1"
          tagColor="#0c4a6e"
        />

        <ProductBottomCTA
          category="paper chemicals"
          ctaHref="/contact?type=trial&category=paper"
          whatsappText="Hi, I am interested in Paper Industrial Solutions (wet-end starches, sizing chemicals, process aids) from Creativity Chemical Solution. Please share more details."
        />
      </main>
    </>
  );
}
