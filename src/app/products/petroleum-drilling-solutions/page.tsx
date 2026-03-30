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
    "Drilling Starch & Oilfield Chemicals | API 13A Compliant | Creativity Chemical Solution",
  description:
    "API 13A compliant drilling starch, HTHP stabilizers, Xanthan Gum, and LCM for water-based drilling fluids. Supplied to ONGC and private operators via Chennai and Cochin ports.",
};

const fluidLossSection: AccordionSectionData = {
  sectionLabel: "Section 1",
  title: "Fluid Loss Control Additives",
  subtitle:
    "Preventing formation damage and differential sticking by sealing the borehole wall against drilling fluid invasion.",
  imageSrc:
    "https://images.pexels.com/photos/1427541/pexels-photo-1427541.jpeg",
  imageAlt: "Oil drilling operations",
  imageCaption:
    "API-grade drilling starch — sealing boreholes and protecting formations since 2012",
  imageRight: false,
  bgFrom: "#fff7ed",
  bgTo: "#ffedd5",
  accentColor: "#b45309",
  borderColor: "#fcd9bd",
  openBg: "#ffedd5",
  closedBg: "#fff7ed",
  hoverBg: "#7c2d12",
  tagColor: "#7c2d12",
  tagBg: "#fcd9bd",
  items: [
    {
      name: "Drilling Starch (API 13A, Section 11)",
      spec: "Non-Fermenting",
      summary:
        "Modified starch conforming to API Specification 13A, Section 11 for use as a filtration control agent in water-based drilling fluids. Bactericide-treated to prevent fermentation in warm formation waters.",
      points: [
        {
          label: "Filtration Control",
          detail:
            "Forms a thin, low-permeability filter cake on the borehole wall — restricting fluid invasion into the formation and preventing differential sticking.",
        },
        {
          label: "Non-Fermenting",
          detail:
            "Biocide treatment prevents bacterial degradation of the starch in the warm, moist downhole environment — maintaining consistent performance throughout the well's drilling phase.",
        },
        {
          label: "Salt Compatibility",
          detail:
            "Pre-gelatinized formulation is compatible with KCl, NaCl, and seawater-based muds — no performance loss in inhibitive systems.",
        },
      ],
    },
    {
      name: "HTHP Stabilizer Starch",
      spec: "Up to 150°C",
      summary:
        "Chemically crosslinked starch derivative engineered to maintain fluid loss control performance in High Temperature High Pressure (HTHP) wells where standard starch degrades above 120°C.",
      points: [
        {
          label: "Thermal Stability",
          detail:
            "Maintains >95% of fluid loss control performance at 150°C (300°F) and 500 psi — tested per API RP 13B-1.",
        },
        {
          label: "Deep Well Capability",
          detail:
            "Suitable for formations with BHST above 120°C — extends the applicability of starch-based systems to deeper, hotter wells.",
        },
        {
          label: "pH Stability",
          detail:
            "Stable across pH 7-12, compatible with lime-treated and KOH-treated mud systems common in deep drilling.",
        },
      ],
    },
    {
      name: "Shale Stabilizer",
      spec: "Reactive Shale",
      summary:
        "Potassium chloride and polymeric combination product that prevents reactive shale swelling and dispersion in the wellbore — one of the most common causes of wellbore instability and stuck pipe.",
      points: [
        {
          label: "Shale Inhibition",
          detail:
            "K+ ions replace Na+ ions on clay surfaces, reducing the driving force for hydration and swelling of smectite-rich shales.",
        },
        {
          label: "Polymer Encapsulation",
          detail:
            "Partially hydrolyzed polyacrylamide (PHPA) component encapsulates shale cuttings, preventing dispersion into the mud system.",
        },
        {
          label: "Tight Hole Prevention",
          detail:
            "Maintains borehole gauge in reactive shale intervals, preventing tight hole conditions that slow or prevent casing running.",
        },
      ],
    },
  ],
};

const rheologySection: AccordionSectionData = {
  sectionLabel: "Section 2",
  title: "Rheology Modifiers & LCM",
  subtitle:
    "Controlling the viscosity, suspension, and flow characteristics of drilling fluids — and sealing the formation when circulation is lost.",
  imageSrc:
    "https://images.pexels.com/photos/7948031/pexels-photo-7948031.jpeg",
  imageAlt: "Drilling fluid management",
  imageCaption:
    "Xanthan gum and LCM materials — maintaining circulation and borehole clean-up",
  imageRight: true,
  bgFrom: "#fefce8",
  bgTo: "#fef9c3",
  accentColor: "#b45309",
  borderColor: "#fcd9bd",
  openBg: "#ffedd5",
  closedBg: "#fff7ed",
  hoverBg: "#7c2d12",
  tagColor: "#7c2d12",
  tagBg: "#fcd9bd",
  items: [
    {
      name: "Xanthan Gum (Drilling Grade)",
      spec: "Shear-Thinning",
      summary:
        "A biopolymer viscosifier providing exceptional low-shear-rate viscosity for cutting suspension while remaining thin under pump shear — the ideal rheology profile for efficient hole cleaning.",
      points: [
        {
          label: "Hole Cleaning",
          detail:
            "High low-shear-rate viscosity (LSRV) ensures cuttings are suspended and transported to surface even at low pump flow rates in deviated wells.",
        },
        {
          label: "Shear-Thinning",
          detail:
            "Thin under pump pressure — reduces ECD (Equivalent Circulating Density), preventing lost circulation in narrow margin wells.",
        },
        {
          label: "Biopolymer Advantage",
          detail:
            "Unlike bentonite, Xanthan Gum provides viscosity without increasing plastic viscosity — allowing higher flow rates with the same pump horsepower.",
        },
      ],
    },
    {
      name: "Guar Gum (Completion & Frac Grade)",
      spec: "High Purity",
      summary:
        "High-purity guar gum for use in completion fluids, workover operations, and hydraulic fracturing. Provides viscosity for proppant transport and fluid loss control in the formation.",
      points: [
        {
          label: "Frac Fluid Base",
          detail:
            "Cross-linkable with borate or zirconate to create high-viscosity frac gels capable of carrying proppant into hydraulic fractures.",
        },
        {
          label: "Completion Fluid",
          detail:
            "Clean, filterable guar solutions used as completion and workover fluids minimize formation damage.",
        },
        {
          label: "Enzymatic Breaker Compatibility",
          detail:
            "Degrades cleanly with enzyme breakers at reservoir temperature — leaving no residue that could impair permeability.",
        },
      ],
    },
    {
      name: "Lost Circulation Material (LCM)",
      spec: "Multi-Grade",
      summary:
        "A blend of fibrous, flake, and granular materials in various mesh grades for sealing microfractures, natural fractures, and vugular formations to restore/maintain full mud returns.",
      points: [
        {
          label: "Multi-Grade Sizing",
          detail:
            "Available in fine (F), medium (M), and coarse (C) grades — or custom blends — to match the range of fracture openings present in the lost zone.",
        },
        {
          label: "Rapid Sealing",
          detail:
            "Fast-acting mechanical sealing reduces the volume of expensive mud lost and minimizes formation damage from mud invasion.",
        },
        {
          label: "Biodegradable",
          detail:
            "Our primary LCM components are natural and biodegradable — compatible with OECD 301B environmental compliance for offshore operations.",
        },
      ],
    },
  ],
};

const faqs = [
  {
    question: "Is your Drilling Starch compatible with KCl and NaCl salt muds?",
    answer:
      "Yes. Our Drilling Starch is pre-gelatinized and formulated for compatibility with saline systems including KCl, NaCl, and seawater-based muds. The standard starch is effective up to 40,000 ppm NaCl. For saturated brine systems, we recommend our cross-linked HTHP grade.",
  },
  {
    question: "What is the shelf life of Drilling Starch?",
    answer:
      "In sealed HDPE bags stored in dry conditions below 35°C, shelf life is 24 months. Once opened, use within 3-6 months. Our starch contains a biocide that inhibits bacterial degradation, but exposure to moisture will shorten shelf life significantly.",
  },
  {
    question: "Can you supply to offshore rigs via Chennai or Cochin ports?",
    answer:
      "Yes. We have experience supplying to ONGC and private operator rigs via both Chennai and Cochin ports, including export documentation for offshore supply vessels. Typical lead time for port delivery is 3-5 working days from order confirmation.",
  },
  {
    question: "What documentation do you provide for API compliance?",
    answer:
      "We provide batch-specific Certificates of Analysis (CoA) conforming to API 13A requirements, including filtration control test data, moisture content, pH, and screen residue. Product is tested in our in-house lab and periodic third-party verification is conducted at NABL-accredited laboratories.",
  },
];

export default function PetroleumDrillingSolutionsPage() {
  return (
    <>
      <StickyContactBar />

      <ProductHeroSection
        title="Precision Chemistry for Deep Drilling:"
        highlightWord="API-Grade"
        subtitle="Fluid Loss Control & Rheology Modifiers for Onshore & Offshore Wells."
        description="Creativity Chemical Solution supplies API 13A-compliant drilling starches and biopolymers that maintain borehole integrity across all well conditions — from shallow onshore formations to demanding HTHP offshore environments."
        imageSrc="/images/category-petroleum.webp"
        imageAlt="Petroleum drilling chemicals"
        primaryCtaLabel="Request Lab Sample"
        primaryCtaHref="/contact?type=lab-sample&category=petroleum"
        accentColor="#b45309"
        accentColorLight="#fbbf24"
        overlayFrom="rgba(20,10,5,0.92)"
        overlayMid="rgba(20,10,5,0.75)"
        overlayTo="rgba(20,10,5,0.42)"
        breadcrumbLabel="Petroleum & Drilling"
        breadcrumbSlug="petroleum-drilling-solutions"
      />

      <ProductAccordionSection section={fluidLossSection} />

      <ProductAccordionSection section={rheologySection} />

      <ProductFAQSection
        faqs={faqs}
        accentColor="#b45309"
        tagColor="#7c2d12"
      />

      <ProductBottomCTA
        category="petroleum drilling"
        ctaHref="/contact?type=lab-sample&category=petroleum"
        whatsappText="Hello, I'm interested in your petroleum drilling chemicals (Drilling Starch, HTHP Stabilizer, Xanthan Gum, LCM). Please share product details and pricing."
      />
    </>
  );
}
