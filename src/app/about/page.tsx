import type { Metadata } from "next";
import { AboutFoundation } from "@/components/about/about-foundation";
import { AboutLeadership } from "@/components/about/about-leadership";
import { AboutQuality } from "@/components/about/about-quality";
import { AboutIndustries } from "@/components/about/about-industries";
import { AboutCta } from "@/components/about/about-cta";

export const metadata: Metadata = {
  title: "About Us | Creativity Chemical Solution — Starch & Adhesive Manufacturer, Coimbatore",
  description:
    "Since 2012, Creativity Chemical Solution has been India's trusted manufacturer of high-purity starch, bio-based adhesives, liquid glucose, and industrial chemicals. Based in Coimbatore & Salem.",
  keywords: [
    "about Creativity Chemical Solution",
    "starch manufacturer India",
    "adhesive manufacturer Coimbatore",
    "bio-based chemicals India",
    "tapioca starch manufacturer",
    "maize starch supplier",
    "industrial chemicals Coimbatore",
  ],
};

export default function AboutPage() {
  return (
    <main>
      <AboutFoundation />
      <AboutLeadership />
      <AboutQuality />
      <AboutIndustries />
      <AboutCta />
    </main>
  );
}
