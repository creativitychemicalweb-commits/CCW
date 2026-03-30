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
  title:
    "Industrial Chemicals Wholesale | HCl, NaOH & Enzymes | Creativity Chemical Solution",
  description:
    "Wholesale supplier of industrial acids, alkalis, bleaching agents, and industrial enzymes for textile, paper, and ETP applications across Tamil Nadu and India.",
};

const acidsAlkalisSection: AccordionSectionData = {
  sectionLabel: "Section 1",
  title: "Acids & Alkalis",
  subtitle:
    "Fundamental pH regulators and reactants for textile processing, effluent treatment, water softening, and chemical manufacturing.",
  imageSrc:
    "https://images.pexels.com/photos/3825539/pexels-photo-3825539.jpeg",
  imageAlt: "Industrial chemical storage",
  imageCaption:
    "High-purity industrial acids and alkalis — supplied in bulk tanker and drum",
  imageRight: false,
  bgFrom: "#fff7ed",
  bgTo: "#ffedd5",
  accentColor: "#c2410c",
  borderColor: "#fed7aa",
  openBg: "#ffedd5",
  closedBg: "#fff7ed",
  hoverBg: "#7c2d12",
  tagColor: "#7c2d12",
  tagBg: "#fed7aa",
  items: [
    {
      name: "Hydrochloric Acid (HCl 30-33%)",
      spec: "Industrial Grade",
      summary:
        "A strong mineral acid widely used for steel pickling, pH control in ETPs, textile desizing, and chemical synthesis. Supplied in HDPE carboys or road tankers.",
      points: [
        {
          label: "Steel & Metal Pickling",
          detail:
            "Removes iron oxide scale from steel surfaces before galvanizing, coating, or further fabrication.",
        },
        {
          label: "ETP pH Control",
          detail:
            "The most cost-effective acid for neutralizing alkaline effluents in textile and dyeing ETPs before discharge.",
        },
        {
          label: "Textile Desizing",
          detail:
            "Acid desizing removes starch and PVA sizing from woven fabrics before dyeing — at controlled concentrations to prevent fiber damage.",
        },
      ],
    },
    {
      name: "Caustic Soda (NaOH)",
      spec: "Flakes & Liquid",
      summary:
        "Sodium hydroxide in 98% flakes and 50% liquid solution. Essential for paper pulping, textile mercerization, soap manufacture, and ETP pH adjustment.",
      points: [
        {
          label: "Textile Mercerization",
          detail:
            "18-25% NaOH solution causes cotton fiber swelling and reorganization — dramatically increasing dye uptake, luster, and strength.",
        },
        {
          label: "Paper Pulping",
          detail:
            "Kraft process uses caustic soda to dissolve lignin and extract cellulose fibers from wood chips.",
        },
        {
          label: "ETP Neutralization",
          detail:
            "Neutralizes acidic effluents from dyeing and pickling operations before biological treatment.",
        },
      ],
    },
    {
      name: "Calcium Hydroxide (Lime)",
      spec: "90%+ Purity",
      summary:
        "Hydrated lime used for water softening, leather processing, and as a low-cost alkali in effluent treatment and road construction.",
      points: [
        {
          label: "Water Softening",
          detail:
            "Lime-soda softening process removes temporary hardness (calcium and magnesium bicarbonates) from process water.",
        },
        {
          label: "Leather Liming",
          detail:
            "Swells hides and removes hair in the beamhouse operation of tanneries — essential for leather processing.",
        },
        {
          label: "ETP Sludge Stabilization",
          detail:
            "Raises pH of sludge to kill pathogens before land application — inexpensive and effective.",
        },
      ],
    },
    {
      name: "Calcium Chloride",
      spec: "77% / 94% Flakes",
      summary:
        "A highly soluble salt with exceptional desiccant and brine properties. Used in drilling fluids, food processing, concrete acceleration, and road dust suppression.",
      points: [
        {
          label: "Drilling Fluid",
          detail:
            "High-density calcium chloride brines are used as completion fluids and packer fluids in oil and gas wells.",
        },
        {
          label: "Concrete Acceleration",
          detail:
            "At 1-2% dosage, accelerates cement hydration — reducing setting time and enabling faster form stripping in cold weather.",
        },
        {
          label: "Dust Suppression",
          detail:
            "Applied on unpaved roads and mine haul roads — hygroscopic nature keeps road surface damp and dust-free.",
        },
      ],
    },
  ],
};

const bleachingAgentsSection: AccordionSectionData = {
  sectionLabel: "Section 2",
  title: "Bleaching & Oxidizing Agents",
  subtitle:
    "Powerful oxidizing agents for textile bleaching, water treatment, disinfection, and chemical synthesis.",
  imageSrc:
    "https://images.pexels.com/photos/2280571/pexels-photo-2280571.jpeg",
  imageAlt: "Chemical bleaching process",
  imageCaption:
    "Hydrogen peroxide and permanganate — eco-friendly bleaching and oxidizing solutions",
  imageRight: true,
  bgFrom: "#fefce8",
  bgTo: "#fef9c3",
  accentColor: "#a16207",
  borderColor: "#fef08a",
  openBg: "#fef9c3",
  closedBg: "#fefce8",
  hoverBg: "#713f12",
  tagColor: "#713f12",
  tagBg: "#fef08a",
  items: [
    {
      name: "Hydrogen Peroxide (H2O2 50%)",
      spec: "Eco Bleach",
      summary:
        "A clean, eco-friendly oxidizing bleach that generates only water as a by-product. The preferred bleaching agent for cotton, paper, and food-grade applications where residue-free treatment is critical.",
      points: [
        {
          label: "Cotton Bleaching",
          detail:
            "At 3-5 g/L in alkali conditions, achieves excellent whiteness without damaging cellulose — far less fiber damage than hypochlorite bleaching.",
        },
        {
          label: "Paper Pulp Brightening",
          detail:
            "Peroxide brightening (P-stage) in the ECF bleaching sequence — chlorine-free and effluent-friendly.",
        },
        {
          label: "ETP Odor Control",
          detail:
            "Oxidizes H2S and organic sulfur compounds in effluent streams — eliminating odor without chlorine residues.",
        },
      ],
    },
    {
      name: "Potassium Permanganate",
      spec: "99% Purity",
      summary:
        "A powerful oxidizing agent with broad applications in denim distress finishing, water treatment, and organic synthesis.",
      points: [
        {
          label: "Denim Distress Finish",
          detail:
            "Spray application on denim creates authentic vintage distress patterns by selectively oxidizing indigo dye — the most popular denim finishing technique.",
        },
        {
          label: "Water Purification",
          detail:
            "Oxidizes iron, manganese, and hydrogen sulfide in borehole and groundwater — producing insoluble precipitates that are filtered out.",
        },
        {
          label: "Odor Control",
          detail:
            "Used in wastewater treatment and food processing facilities to oxidize odorous organic compounds.",
        },
      ],
    },
    {
      name: "Sodium Hypochlorite (NaOCl)",
      spec: "10-12% Active Cl",
      summary:
        "Liquid bleach used for textile bleaching, surface disinfection, and municipal water treatment. Cost-effective and widely available.",
      points: [
        {
          label: "Textile Bleaching",
          detail:
            "Rapid, low-cost bleaching for cotton knits and wovens — requires careful pH and temperature control to prevent over-bleaching and fiber damage.",
        },
        {
          label: "Surface Disinfection",
          detail:
            "Hospital-grade disinfection of floors, equipment, and surfaces in food processing and healthcare facilities.",
        },
        {
          label: "Water Chlorination",
          detail:
            "Municipal and industrial water treatment for bacteriological safety compliance.",
        },
      ],
    },
  ],
};

const industrialEnzymesSection: AccordionSectionData = {
  sectionLabel: "Section 3",
  title: "Industrial Enzymes",
  subtitle:
    "Bio-catalysts that enable cleaner, greener processing — replacing harsh chemicals with targeted enzymatic action.",
  imageSrc:
    "https://images.pexels.com/photos/4033148/pexels-photo-4033148.jpeg",
  imageAlt: "Industrial enzyme application",
  imageCaption:
    "Enzymatic processing — precision chemistry that replaces harsh chemicals",
  imageRight: false,
  bgFrom: "#fff7ed",
  bgTo: "#ffedd5",
  accentColor: "#c2410c",
  borderColor: "#fed7aa",
  openBg: "#ffedd5",
  closedBg: "#fff7ed",
  hoverBg: "#7c2d12",
  tagColor: "#7c2d12",
  tagBg: "#fed7aa",
  items: [
    {
      name: "Amylase (Desizing Enzyme)",
      spec: "Starch Removal",
      summary:
        "Thermostable alpha-amylase for enzymatic desizing of starch-sized woven fabrics. Completely and specifically removes starch sizing without any risk of fiber damage.",
      points: [
        {
          label: "Fiber-Safe Desizing",
          detail:
            "Unlike acid or oxidative desizing, enzymes act specifically on starch molecules — no risk of cellulose degradation and strength loss.",
        },
        {
          label: "Low Temperature",
          detail:
            "Thermostable grades work at 55-65°C — lower temperature than oxidative methods, saving heat energy.",
        },
        {
          label: "Wastewater Reduction",
          detail:
            "Enzymatic desizing produces lower COD/BOD effluent compared to acid or alkali desizing — reducing ETP load.",
        },
      ],
    },
    {
      name: "Cellulase (Bio-Polishing)",
      spec: "Fuzz Removal",
      summary:
        "Cellulase enzyme for bio-polishing of cotton fabrics — removes surface fuzz and pilling to create a smooth, peach-skin surface and improve color vibrancy.",
      points: [
        {
          label: "Surface Fuzz Removal",
          detail:
            "Cellulase cuts protruding microfibrils at the fabric surface — eliminating pilling tendency and giving a premium smooth hand-feel.",
        },
        {
          label: "Color Brightness",
          detail:
            "Removing fuzz dramatically improves color depth and vibrancy — producing brighter, more saturated colors in dyed fabrics.",
        },
        {
          label: "Stone-Wash Effect",
          detail:
            "When used with pumice stones or in the absence of stones, produces the classic denim stone-wash appearance enzymatically.",
        },
      ],
    },
    {
      name: "Catalase (Peroxide Killer)",
      spec: "After Bleaching",
      summary:
        "Catalase enzyme rapidly decomposes residual hydrogen peroxide in fabric after bleaching — eliminating the need for water washing stages before dyeing.",
      points: [
        {
          label: "Eliminates Rinse Step",
          detail:
            "A 15-minute catalase treatment completely destroys residual H2O2 — saving 3-4 water washing stages and significant water and energy costs.",
        },
        {
          label: "Dyeing Compatibility",
          detail:
            "Residual peroxide destroys reactive dye — catalase ensures clean, bright, reproducible dyeing without shade variation.",
        },
        {
          label: "Cold Enzymatic Bleaching",
          detail:
            "Enables an integrated cold peroxide bleaching + catalase + dyeing sequence in a single bath at low temperatures.",
        },
      ],
    },
  ],
};

const faqs = [
  {
    question: "What safety measures are required for handling HCl?",
    answer:
      "HCl is highly corrosive and releases acidic fumes. Proper PPE (acid-resistant gloves, face shield, chemical apron) is mandatory. Storage requires HDPE or FRP tanks in ventilated areas, segregated from alkalis and oxidizers. We provide MSDS with every shipment and can advise on safe handling protocols.",
  },
  {
    question: "What are the benefits of enzymes over conventional chemicals?",
    answer:
      "Enzymes offer several advantages: they work at lower temperatures (saving energy), are specific in their action (no unintended side reactions), produce lower effluent load (lower COD/BOD), and are biodegradable themselves. The main consideration is that enzymes are more expensive per kg but are used at very low concentrations (1-5 g/L), making the total cost comparable or lower.",
  },
  {
    question: "Do you supply Hydrogen Peroxide in bulk tankers?",
    answer:
      "Yes, we supply H2O2 in HDPE carboys (30 kg), IBC totes (1000 L), and bulk tanker loads for large textile mills. Tanker supply requires compatible stainless steel or HDPE receiving tanks. We can advise on storage requirements.",
  },
  {
    question:
      "Can Caustic Soda (liquid) and Caustic Soda (flakes) be used interchangeably?",
    answer:
      "Yes, for most applications they are interchangeable — just adjust for the solid content difference (50% liquid vs 98% flakes). Liquid is more convenient for continuous dosing systems. Flakes are preferred where precise dosing by weight is needed or where storage space is limited. We supply both grades.",
  },
];

export default function IndustrialChemicalsPage() {
  return (
    <>
      <StickyContactBar />
      <ProductHeroSection
        title="Essential Industrial Chemistry:"
        highlightWord="Acids, Alkalis & Enzymes"
        subtitle="Reliable Wholesale Supply for Process Industries Across India."
        description="Creativity Chemical Solution is a trusted wholesaler of high-purity industrial chemicals — from HCl and Caustic Soda to bio-catalysts and disinfectants. Your supply chain continuity is our priority."
        imageSrc="/images/category-industrial.webp"
        imageAlt="Industrial chemicals manufacturing"
        primaryCtaLabel="Get Bulk Quote"
        primaryCtaHref="/contact?type=bulk-quote&category=industrial"
        accentColor="#b45309"
        accentColorLight="#fcd34d"
        overlayFrom="rgba(41,15,5,0.88)"
        overlayMid="rgba(41,15,5,0.72)"
        overlayTo="rgba(41,15,5,0.38)"
        breadcrumbLabel="Industrial Chemicals"
        breadcrumbSlug="industrial-chemicals"
      />
      <ProductAccordionSection section={acidsAlkalisSection} />
      <ProductAccordionSection section={bleachingAgentsSection} />
      <ProductAccordionSection section={industrialEnzymesSection} />
      <ProductFAQSection
        faqs={faqs}
        accentColor="#b45309"
        tagColor="#7c2d12"
      />
      <ProductBottomCTA
        category="industrial chemical"
        ctaHref="/contact?type=bulk-quote&category=industrial"
        whatsappText="Hi, I am interested in industrial chemicals (HCl, Caustic Soda, Enzymes) from Creativity Chemical Solution. Please share more details."
      />
    </>
  );
}
