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
    "Animal Feed Ingredients | Maize Gluten & Feed Additives | Creativity Chemical Solution",
  description:
    "Supplier of Maize Gluten, Tapioca Residue, Antioxidants, and Mycotoxin Binders for poultry, dairy cattle, and aqua feed formulations. Aflatoxin-free guarantee.",
};

const proteinEnergySources: AccordionSectionData = {
  sectionLabel: "Section 1",
  title: "Protein & Energy Sources",
  subtitle:
    "High-quality, cost-effective protein and energy ingredients to optimize feed formulations and improve livestock performance.",
  imageSrc:
    "https://images.pexels.com/photos/1459452/pexels-photo-1459452.jpeg",
  imageAlt: "Animal feed ingredients",
  imageCaption:
    "High-protein maize gluten — superior xanthophylls for vibrant egg yolks",
  imageRight: false,
  bgFrom: "#fffbeb",
  bgTo: "#fef3c7",
  accentColor: "#d97706",
  borderColor: "#fde68a",
  openBg: "#fef3c7",
  closedBg: "#fffbeb",
  hoverBg: "#92400e",
  tagColor: "#78350f",
  tagBg: "#fde68a",
  items: [
    {
      name: "Maize Gluten (60% Protein)",
      spec: "High Xanthophylls",
      summary:
        "A co-product of wet maize milling with concentrated protein content (20-60%) and naturally high xanthophyll levels — the yellow pigment that gives egg yolks their rich color and premium poultry skin a golden appearance.",
      points: [
        {
          label: "Poultry Pigmentation",
          detail:
            "Xanthophylls (lutein + zeaxanthin) at 100-200 ppm provide natural, consistent yolk color that consumers associate with free-range, premium eggs.",
        },
        {
          label: "High Digestibility",
          detail:
            "Maize protein (zein) is highly digestible for poultry and pigs — better amino acid utilization than many plant protein alternatives.",
        },
        {
          label: "Soy Partial Replacement",
          detail:
            "Can replace 15-20% of soybean meal in broiler and layer diets, significantly reducing formulation costs without sacrificing performance.",
        },
      ],
    },
    {
      name: "Tapioca Residue (Cassava Pomace)",
      spec: "Energy Source",
      summary:
        "The dried fiber-rich residue from tapioca starch extraction. Contains 50-60% starch and a significant fiber fraction, providing sustained energy release and promoting rumen health in ruminants.",
      points: [
        {
          label: "Rumen Energy Source",
          detail:
            "Slowly fermentable starch prevents rumen acidosis while providing sustained energy — ideal for transition cow and early lactation dairy cattle diets.",
        },
        {
          label: "Rumen Buffer Effect",
          detail:
            "High fiber content (NDF 15-20%) buffers rumen pH, reducing the risk of subclinical acidosis in high-production dairy herds.",
        },
        {
          label: "Cost-Effective Energy",
          detail:
            "Provides energy at a lower cost per Mcal than maize grain — a major cost reduction for high-volume dairy and beef operations.",
        },
      ],
    },
    {
      name: "Maize Fiber",
      spec: "Prebiotic Fiber",
      summary:
        "The bran and hull fraction from maize wet milling. Contains a unique combination of digestible and indigestible fiber, acting as a natural prebiotic to support gut microbiome health.",
      points: [
        {
          label: "Gut Motility",
          detail:
            "Insoluble fiber promotes normal gut motility in poultry and pigs — reducing the risk of wet litter (poultry) and constipation (sows).",
        },
        {
          label: "Prebiotic Effect",
          detail:
            "Fermentable fiber fractions (arabinoxylan) serve as substrate for beneficial Lactobacillus species — improving gut flora balance.",
        },
        {
          label: "Dilution Medium",
          detail:
            "Used as a low-cost, neutral-flavored dilution and anti-caking medium in premix and feed additive blending.",
        },
      ],
    },
  ],
};

const stabilizersGutHealth: AccordionSectionData = {
  sectionLabel: "Section 2",
  title: "Stabilizers, Gut Health & Protection",
  subtitle:
    "Protecting nutrient value from oxidation, mycotoxin contamination, and pathogen load — ensuring every batch of feed delivers full nutritional value.",
  imageSrc:
    "https://images.pexels.com/photos/1108099/pexels-photo-1108099.jpeg",
  imageAlt: "Healthy livestock feed management",
  imageCaption:
    "Feed stabilizers and antioxidants — protecting nutritional integrity from mill to manger",
  imageRight: true,
  bgFrom: "#fffbeb",
  bgTo: "#fef3c7",
  accentColor: "#d97706",
  borderColor: "#fde68a",
  openBg: "#fef3c7",
  closedBg: "#fffbeb",
  hoverBg: "#92400e",
  tagColor: "#78350f",
  tagBg: "#fde68a",
  items: [
    {
      name: "Antioxidant Liquid Blend",
      spec: "Rancidity Prevention",
      summary:
        "A synergistic blend of BHA, BHT, and ethoxyquin that prevents oxidative rancidity of fat-soluble vitamins (A, D, E) and unsaturated fatty acids in stored feed and ingredients.",
      points: [
        {
          label: "Vitamin Protection",
          detail:
            "Prevents destruction of fat-soluble vitamins A, D, and E during feed storage — ensuring animals receive the full supplemented dose.",
        },
        {
          label: "Fat Rancidity Control",
          detail:
            "Protects high-fat ingredients (fish meal, meat meal, fat additions) from peroxidation — rancid fat causes palatability loss and performance decline.",
        },
        {
          label: "Extended Shelf Life",
          detail:
            "Allows feed to be stored for 4-6 months without nutritional degradation — critical for seasonal procurement strategies.",
        },
      ],
    },
    {
      name: "Mycotoxin Binders",
      spec: "Aflatoxin Free",
      summary:
        "Broad-spectrum mycotoxin binders based on bentonite clay, HSCAS, and yeast cell wall derivatives that adsorb aflatoxins, fumonisins, and zearalenone in the gut — preventing absorption into the bloodstream.",
      points: [
        {
          label: "Aflatoxin Binding",
          detail:
            "HSCAS clay achieves >90% adsorption of aflatoxin B1 at recommended inclusion levels — protecting liver function in poultry and dairy.",
        },
        {
          label: "Broad Spectrum",
          detail:
            "Our premium grade binds both polar (aflatoxins) and non-polar (fumonisins, DON) mycotoxins — comprehensive protection.",
        },
        {
          label: "Gut Health Bonus",
          detail:
            "Yeast cell wall fraction (mannan oligosaccharides) provides additional pathogen exclusion and immune stimulation.",
        },
      ],
    },
    {
      name: "Sodium Bicarbonate Feed Grade",
      spec: "Rumen Buffer",
      summary:
        "Pharmaceutical-grade sodium bicarbonate for use as a rumen pH buffer in dairy and feedlot cattle diets — especially important in high-grain, high-production TMR rations.",
      points: [
        {
          label: "Rumen pH Stabilization",
          detail:
            "Neutralizes excess volatile fatty acids (VFA) produced during rapid starch fermentation — preventing subclinical rumen acidosis.",
        },
        {
          label: "Milk Fat Recovery",
          detail:
            "Subacute rumen acidosis depresses milk fat — sodium bicarb supplementation at 0.75-1% of DM restores milk fat percentage.",
        },
        {
          label: "Heat Stress Management",
          detail:
            "During summer heat stress, bicarbonate helps counteract respiratory alkalosis — maintaining cow comfort and production.",
        },
      ],
    },
  ],
};

const faqs = [
  {
    question: "Can Maize Gluten replace soybean meal in my poultry diet?",
    answer:
      "Yes, partially. Maize Gluten (60% CP) can replace 15-20% of SBM in broiler and layer diets without affecting performance, while significantly reducing formulation cost. For higher inclusion levels, amino acid balance (especially lysine and tryptophan) needs to be corrected with a synthetic amino acid. Our nutritionists can help with formulation adjustments.",
  },
  {
    question: "Is Tapioca Residue safe for pregnant cows?",
    answer:
      "Yes, it is an excellent energy source for transition cows and during early lactation. The key is gradual introduction over 2-3 weeks to allow the rumen microbiome to adapt to the increased starch content. It should not be the sole energy source for very close-up dry cows.",
  },
  {
    question: "What is the aflatoxin content in your Maize Gluten?",
    answer:
      "Our Maize Gluten is tested for aflatoxin B1 and total aflatoxin (B1+B2+G1+G2) at every batch. We guarantee total aflatoxin below 10 ppb (the FSSAI limit for animal feed ingredients). Certificates of Analysis are available with each delivery.",
  },
  {
    question: "Do you supply Non-GMO options for export markets?",
    answer:
      "Yes. We offer Non-GMO certified Maize Gluten and Tapioca Residue, sourced from traceable, Non-GMO-verified farms, suitable for export to the EU, Japan, and Korea where Non-GMO feed labeling is required.",
  },
];

export default function AnimalNutritionPage() {
  return (
    <>
      <StickyContactBar />

      <main>
        <ProductHeroSection
          title="Optimize Herd Health:"
          highlightWord="Science-Backed"
          subtitle="Nutritional Solutions for Poultry, Cattle & Aqua Feed."
          description="Creativity Chemical Solution supplies high-digestibility proteins, concentrated energy sources, and feed stabilizers that improve Feed Conversion Ratios, protect nutrients from oxidation, and support gut health across all livestock categories."
          imageSrc="/images/category-animal-nutrition.webp"
          imageAlt="Animal nutrition and feed ingredients"
          breadcrumbLabel="Animal Nutrition"
          breadcrumbSlug="animal-nutrition"
          primaryCtaLabel="Get Feed Advice"
          primaryCtaHref="/contact?type=advice&category=animal-nutrition"
          accentColor="#d97706"
          accentColorLight="#fbbf24"
          overlayFrom="rgba(41,28,5,0.88)"
          overlayMid="rgba(41,28,5,0.72)"
          overlayTo="rgba(41,28,5,0.38)"
        />

        <ProductAccordionSection section={proteinEnergySources} />

        <ProductAccordionSection section={stabilizersGutHealth} />

        <ProductFAQSection
          faqs={faqs}
          accentColor="#d97706"
          tagColor="#78350f"
        />

        <ProductBottomCTA
          category="animal nutrition"
          ctaHref="/contact?type=sample&category=animal-nutrition"
          whatsappText="Hi, I'm interested in animal nutrition feed ingredients (Maize Gluten, Tapioca Residue, Antioxidants). Please share product details and pricing."
        />
      </main>
    </>
  );
}
