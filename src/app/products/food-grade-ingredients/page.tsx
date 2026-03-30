import type { Metadata } from "next";
import { FoodHero } from "@/components/product/food/food-hero";
import { RichScrollSections } from "@/components/product/food/rich-scroll-sections";
import { ApplicationGrid } from "@/components/product/food/application-grid";
import { UspAndFaq } from "@/components/product/food/usp-and-faq";
import { BottomCTA } from "@/components/product/food/bottom-cta";
import { StickyContactBar } from "@/components/ui/sticky-contact-bar";
import { generateProductSchema, generateFAQPageSchema, generateBreadcrumbSchema } from "@/lib/schema";
import { getProductBySlug } from "@/src/data/products";

export const metadata: Metadata = {
  title: "Food Grade Starch & Ingredients | Creativity Chemical Solution",
  description:
    "India's leading manufacturer of Food Grade Maize Starch, Liquid Glucose, Maltodextrin, and functional food additives. FSSAI compliant, Halal/Kosher certified. Supplying bakeries, confectioneries, and food processors across India.",
  keywords: [
    "food grade starch manufacturer India",
    "liquid glucose supplier Coimbatore",
    "wholesale food additives",
    "maltodextrin manufacturer",
    "bakery ingredients wholesale",
    "maize starch supplier Tamil Nadu",
    "tapioca starch manufacturer",
    "dextrose monohydrate India",
    "xanthan gum supplier",
    "FSSAI certified starch",
  ],
  openGraph: {
    title: "Food Grade Starch & Ingredients | Creativity Chemical Solution",
    description:
      "Premium food-grade starches, sweeteners, and functional additives manufactured in Salem & Coimbatore. Request a sample today.",
    images: ["/images/category-food.webp"],
    type: "website",
  },
};

const faqs = [
  {
    question: "Is your Maize Starch suitable for gluten-free products?",
    answer:
      "Yes, our Maize Starch is naturally gluten-free and produced in a facility that minimises cross-contamination, making it an excellent thickener for gluten-free flour blends.",
  },
  {
    question: "What is the difference between Dextrose Monohydrate and Anhydrous?",
    answer:
      "Monohydrate contains about 9% water of crystallisation and dissolves faster with a pleasant cooling effect. Anhydrous is 99.5% pure glucose, used where moisture control is critical — such as in premium chocolates and pharmaceutical coatings.",
  },
  {
    question: "Can you supply Non-GMO Maltodextrin?",
    answer:
      "Absolutely. We offer Non-GMO Maltodextrin derived from non-GMO maize or tapioca, suitable for infant food formulations and export markets with strict GMO regulations.",
  },
  {
    question: "Do you offer bulk packaging for industrial bakeries?",
    answer:
      "Yes, we supply in 25 kg HDPE bags, 50 kg bags, and 850 kg Jumbo bags for large-scale automation lines. Custom packing configurations are available on request.",
  },
  {
    question: "How does Xanthan Gum work with your starch products?",
    answer:
      "Xanthan Gum acts synergistically with our Modified Starches. While starch provides bulk viscosity, Xanthan Gum adds shear-thinning capability (pourability) and suspension — creating a superior texture in sauces, dressings, and gluten-free bread.",
  },
];

export default function FoodGradeIngredientsPage() {
  const product = getProductBySlug("food-grade-ingredients");
  const baseUrl = "https://creativitychemical.com";

  const productSchema = product
    ? generateProductSchema(product, baseUrl)
    : null;

  const faqSchema = generateFAQPageSchema(
    faqs.map((f) => ({ question: f.question, answer: f.answer }))
  );

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: `${baseUrl}/` },
    { name: "Products", url: `${baseUrl}/products` },
    { name: "Food Grade Ingredients", url: `${baseUrl}/products/food-grade-ingredients` },
  ]);

  return (
    <>
      {productSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
        />
      )}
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
        <FoodHero />
        <RichScrollSections />
        <ApplicationGrid />
        <UspAndFaq faqs={faqs} />
        <BottomCTA />
      </main>
    </>
  );
}
