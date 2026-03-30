"use client";

import { HomeHero } from "@/components/sections/home-hero";
import { HomeAbout } from "@/components/sections/home-about";
import { Sustainability } from "@/components/sections/sustainability";
import { IndustriesServed } from "@/components/sections/industries-served";
import { HowWeWork } from "@/components/sections/how-we-work";
import { Achievements } from "@/components/sections/achievements";
import { Testimonials } from "@/components/sections/testimonials";

export default function Home() {
  return (
    <main>
      <HomeHero />
      <HomeAbout />
      <Sustainability />
      <IndustriesServed />
      <HowWeWork />
      <Achievements />
      <Testimonials />
    </main>
  );
}
