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
  title: "Textile Sizing Starch & Finishing Agents | Creativity Chemical Solution",
  description:
    "Manufacturer and supplier of Thin Boiling Starch, PVA sizing, White Dextrin finishers, and Xanthan Gum printing thickeners for the Coimbatore and Tirupur textile industry.",
};

const warpSizingSection: AccordionSectionData = {
  sectionLabel: "Section 1",
  title: "Warp Sizing Solutions",
  subtitle:
    "Protecting warp yarn from the mechanical stress of weaving — reducing breakages and increasing loom efficiency on all yarn types and loom speeds.",
  imageSrc: "https://images.pexels.com/photos/3601430/pexels-photo-3601430.jpeg",
  imageAlt: "Textile warp sizing process",
  imageCaption:
    "Thin boiling starch on a sizing machine — building weavability into every thread",
  imageRight: false,
  bgFrom: "#ecfeff",
  bgTo: "#cffafe",
  accentColor: "#0891b2",
  borderColor: "#a5f3fc",
  openBg: "#cffafe",
  closedBg: "#ecfeff",
  hoverBg: "#164e63",
  tagColor: "#164e63",
  tagBg: "#a5f3fc",
  items: [
    {
      name: "Thin Boiling Starch (Fluidity 40-90)",
      spec: "Deep Penetration",
      summary:
        "A chemically acid-thinned starch with controlled low viscosity at high solid concentrations. Penetrates into the yarn bundle to bond individual fibers — not just surface coating, creating maximum abrasion resistance.",
      points: [
        {
          label: "Core Penetration",
          detail:
            "Low viscosity at 12-18% solids allows the starch solution to penetrate the yarn bundle — binding fibers together internally for superior abrasion resistance at the weaving heddles and reed.",
        },
        {
          label: "Custom Fluidity",
          detail:
            "Available in Fluidity 40, 55, 70, and 90 to match your yarn count. Higher fluidity = lower viscosity = better penetration for finer counts.",
        },
        {
          label: "30% Breakage Reduction",
          detail:
            "Customers report a consistent 25-35% reduction in warp breakages per 10,000 picks compared to native starch sizing — translating directly into higher loom efficiency and output.",
        },
      ],
    },
    {
      name: "Textile Grade Native Maize Starch",
      spec: "Cost-Effective",
      summary:
        "Unmodified maize starch for sizing coarser cotton yarn counts (above 20s Ne) and for mills with conventional rapier and projectile looms where penetration requirements are less demanding.",
      points: [
        {
          label: "Coarse Count Suitability",
          detail:
            "Ideal for 10s-20s Ne cotton yarns used in denim, canvas, and industrial fabrics — provides adequate sizing film at lower cost.",
        },
        {
          label: "Good Film Forming",
          detail:
            "Forms a robust, cohesive film on the yarn surface that provides acceptable protection at loom speeds up to 400 rpm.",
        },
        {
          label: "Ease of Desizing",
          detail:
            "Easily removed by enzymatic (amylase) or oxidative desizing before dyeing — no residual sizing problems in the dye bath.",
        },
      ],
    },
    {
      name: "PVA Sizing Agents",
      spec: "Synthetic Blend",
      summary:
        "Polyvinyl Alcohol sizing agents, used alone or in blend with starch, for synthetic (polyester) and poly-cotton yarn sizes. PVA provides excellent adhesion to hydrophobic synthetic fibers.",
      points: [
        {
          label: "Polyester Adhesion",
          detail:
            "PVA forms strong adhesion to polyester fiber surfaces where starch alone does not bind — essential for sizing polyester and poly-cotton warps.",
        },
        {
          label: "Smooth, Stiff Film",
          detail:
            "Produces a very smooth, stiff film around the yarn bundle — ideal for high-speed air-jet weaving of fine poly-cotton fabrics.",
        },
        {
          label: "Enzymatic Desizing",
          detail:
            "PVA-sized fabrics are typically desized with hot water (90°C) or special desizing agents. We provide a coordinated sizing + desizing solution.",
        },
      ],
    },
  ],
};

const finishingSection: AccordionSectionData = {
  sectionLabel: "Section 2",
  title: "Finishing & Stiffening Agents",
  subtitle:
    "Defining the hand-feel, drape, and appearance of finished fabrics — from crisp formal shirts to soft flowing sarees.",
  imageSrc: "https://images.pexels.com/photos/6044266/pexels-photo-6044266.jpeg",
  imageAlt: "Fabric finishing process",
  imageCaption: "Dextrin-based fabric finish — crisp, clean, and perfectly sized garments",
  imageRight: true,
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
      name: "White Dextrin Fabric Finisher",
      spec: "Crisp Finish",
      summary:
        "Highly soluble, clear-drying white dextrin provides a crisp, body-building finish to cotton, linen, and rayon fabrics. The classic starch finish for formal shirts, linen garments, and handkerchiefs.",
      points: [
        {
          label: "High Solubility",
          detail:
            "Dissolves completely in warm water without cooking — simplifying the padding bath preparation and reducing energy in the finishing department.",
        },
        {
          label: "Clear Finish",
          detail:
            "Dries to a clear, glossy film — preserving the natural color of white and dyed fabrics without yellowing.",
        },
        {
          label: "Crisp Hand-Feel",
          detail:
            "Provides the characteristic crisp, papery stiffness required for formal dress shirts and uniform fabrics — durable through normal wear.",
        },
      ],
    },
    {
      name: "Fabric Stiffeners (Modified Starch)",
      spec: "Long-Lasting",
      summary:
        "Crosslinked starch-based fabric stiffeners for heavy-duty stiffening of canvas, buckram, interlining, and shoe upper materials. Resistant to humidity and washing.",
      points: [
        {
          label: "Heavy Fabric Stiffening",
          detail:
            "Provides rigid, permanent body to canvas, buckram, and shoe components — maintaining stiffness even in humid conditions.",
        },
        {
          label: "Laundering Durability",
          detail:
            "Cross-linking agents improve wash-fastness of the stiffening finish — remains effective through multiple laundering cycles.",
        },
        {
          label: "Industrial Laundry",
          detail:
            "Used in hotel linen and uniform laundry services to restore finish and crispness to cotton uniforms and bed sheets.",
        },
      ],
    },
    {
      name: "Laundry Starch",
      spec: "Easy Application",
      summary:
        "Ready-to-use liquid starch formulation for institutional and industrial laundry operations. Spray or pad application restores the original body and appearance to cotton and linen garments.",
      points: [
        {
          label: "Spray Application",
          detail:
            "Can be applied by spray, dip, or padding mangle — versatile for all institutional laundry methods.",
        },
        {
          label: "Easy Ironing",
          detail:
            "Provides excellent glide during ironing — reducing pressing time and preventing scorch marks.",
        },
        {
          label: "Fresh Appearance",
          detail:
            "Restores the new-garment appearance to worn cotton uniforms, hotel linens, and formal wear — improving brand presentation for hospitality and corporate clients.",
        },
      ],
    },
  ],
};

const printingThickenersSection: AccordionSectionData = {
  sectionLabel: "Section 3",
  title: "Textile Printing Thickeners",
  subtitle:
    "Carriers that hold reactive dyes precisely on the fabric surface — ensuring vibrant colors and sharp definition.",
  imageSrc: "https://images.pexels.com/photos/6044270/pexels-photo-6044270.jpeg",
  imageAlt: "Textile printing process",
  imageCaption:
    "Printing thickeners — precision color placement for sharp, vibrant textile prints",
  imageRight: false,
  bgFrom: "#ecfeff",
  bgTo: "#cffafe",
  accentColor: "#0891b2",
  borderColor: "#a5f3fc",
  openBg: "#cffafe",
  closedBg: "#ecfeff",
  hoverBg: "#164e63",
  tagColor: "#164e63",
  tagBg: "#a5f3fc",
  items: [
    {
      name: "White Dextrin Printing Thickener",
      spec: "Sharp Definition",
      summary:
        "Highly soluble white dextrin provides a printing paste thickener with excellent rheology for screen and rotary printing with reactive and vat dyes on cotton.",
      points: [
        {
          label: "Sharp Outline",
          detail:
            "High viscosity at rest with adequate thixotropy provides sharp, clean outline reproduction — no bleeding at the edge of prints even on fine mesh screens.",
        },
        {
          label: "Good Dye Compatibility",
          detail:
            "Compatible with all common reactive, vat, and pigment dye systems — no incompatibility or shade shift.",
        },
        {
          label: "Easy Washout",
          detail:
            "Rinses out completely during the after-print washing sequence — no residual starch gum causing stiffness in the printed areas.",
        },
      ],
    },
    {
      name: "Xanthan Gum Printing Paste",
      spec: "Reactive Dyes",
      summary:
        "Premium printing thickener for high-definition reactive dye printing on cotton, viscose, and modal fabrics. Provides superior color yield and outstanding sharpness compared to alginate alternatives at lower cost.",
      points: [
        {
          label: "High Viscosity",
          detail:
            "At 1-2% concentration, provides high viscosity suitable for all screen and rotary printing methods — from simple flat screens to 150 mesh rotary heads.",
        },
        {
          label: "Superior Color Yield",
          detail:
            "Unlike sodium alginate, Xanthan Gum does not form insoluble compounds with hard water calcium ions — giving consistent, brighter color yield in all water conditions.",
        },
        {
          label: "Cost Advantage",
          detail:
            "20-30% cost saving over imported sodium alginate with equivalent or superior performance — especially in hard water areas like Coimbatore and Tirupur.",
        },
      ],
    },
    {
      name: "Water-Based Textile Inks",
      spec: "Low VOC",
      summary:
        "Complete range of water-based pigment inks for screen printing on knitwear, T-shirts, and casual wear. Low VOC, soft-hand feel, and GOTS-compatible formulations.",
      points: [
        {
          label: "Soft Hand-Feel",
          detail:
            "Water-based pigment inks dry to a soft, flexible film — no stiff, plastisol-type hand-feel that consumers dislike in premium garments.",
        },
        {
          label: "GOTS Compatible",
          detail:
            "Formulated with GOTS and Oeko-Tex Standard 100 approved chemicals — suitable for organic cotton and premium ethical fashion brands.",
        },
        {
          label: "Wash Fastness",
          detail:
            "Properly cured (160°C, 3 minutes) prints achieve ISO 4 wash fastness — suitable for commercial garment applications.",
        },
      ],
    },
  ],
};

const faqs = [
  {
    question:
      "What is the advantage of Thin Boiling Starch over Native Starch for air-jet weaving?",
    answer:
      "Air-jet looms run at 500-700 rpm and subject warp yarns to extremely high abrasion at the heddles and reed. Thin Boiling Starch has much lower viscosity, allowing it to penetrate into the yarn bundle to bond individual fibers — not just surface coat. This internal bonding is what dramatically reduces breakage rates. Native starch mostly surface-coats and is not suitable for air-jet weaving above 20s Ne.",
  },
  {
    question: "Can you customize the fluidity of the Thin Boiling Starch?",
    answer:
      "Yes, this is our specialty. We manufacture Thin Boiling Starch in Fluidity 40, 55, 70, 80, and 90. The correct fluidity depends on your yarn count, machine speed, and size box conditions. Our technical team will visit your sizing department and recommend the optimal fluidity. We also do custom intermediate fluidity grades on minimum order quantities.",
  },
  {
    question:
      "Is your Xanthan Gum thickener compatible with my existing reactive dye system?",
    answer:
      "Yes. Xanthan Gum is compatible with all major reactive dye brands used in the Indian market including Bezaktiv (Bezema), Levafix/Remazol (DyStar), and Cibacron (Archroma). Unlike sodium alginate, it does not react with divalent cations, making it superior in hard water — which is a common challenge in Coimbatore and Tirupur mills.",
  },
  {
    question:
      "Do you offer enzymatic desizing agents to complement your sizing products?",
    answer:
      "Yes. We supply thermostable alpha-amylase desizing enzymes under our Industrial Chemicals range. Using our starch for sizing and our enzyme for desizing creates a coordinated system — we can guarantee complete starch removal with our enzyme at the correct dosage and temperature conditions.",
  },
];

export default function TextileSizingSolutionsPage() {
  return (
    <>
      <StickyContactBar />

      <ProductHeroSection
        title="Weaving Excellence:"
        highlightWord="Advanced Sizing"
        subtitle="Finishing Solutions for the Coimbatore & Tirupur Textile Ecosystem."
        description="Creativity Chemical Solution delivers warp sizing starches, finishing agents, and printing thickeners engineered for Indian yarn counts, local water conditions, and high-speed air-jet looms — reducing yarn breakage and maximizing loom efficiency."
        imageSrc="/images/category-textile.webp"
        imageAlt="Textile manufacturing and sizing"
        primaryCtaLabel="Request Sizing Trial"
        primaryCtaHref="/contact?type=trial&category=textile"
        accentColor="#0891b2"
        accentColorLight="#67e8f9"
        overlayFrom="rgba(5,25,45,0.88)"
        overlayMid="rgba(5,25,45,0.72)"
        overlayTo="rgba(5,25,45,0.38)"
        breadcrumbLabel="Textile Products"
        breadcrumbSlug="textile-sizing-solutions"
      />

      <ProductAccordionSection section={warpSizingSection} />

      <ProductAccordionSection section={finishingSection} />

      <ProductAccordionSection section={printingThickenersSection} />

      <ProductFAQSection
        faqs={faqs}
        accentColor="#0891b2"
        tagColor="#164e63"
      />

      <ProductBottomCTA
        category="textile sizing"
        ctaHref="/contact?type=trial&category=textile"
        whatsappText="Hi, I'm interested in Creativity Chemical Solution's textile sizing and finishing products. Please share more details."
      />
    </>
  );
}
