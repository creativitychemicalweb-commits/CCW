"use client";

import { useState } from "react";
import { ProductData } from "@/src/types/product";
import { ProductHero } from "@/components/product/product-hero";
import { DeepDiveTabs } from "@/components/product/deep-dive-tabs";
import { AccordionList } from "@/components/product/accordion-list";
import { TechSpecsTable } from "@/components/product/tech-specs-table";
import { IconGrid } from "@/components/product/icon-grid";
import { FAQAccordion } from "@/components/product/faq-accordion";
import { ImpactStats } from "@/components/product/impact-stats";
import { CustomSolutionsCTA } from "@/components/product/custom-solutions-cta";
import { TDSLeadModal } from "@/components/product/tds-lead-modal";
import { StickyContactBar } from "@/components/ui/sticky-contact-bar";

interface ProductPageClientProps {
  product: ProductData;
}

export function ProductPageClient({ product }: ProductPageClientProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenTDSModal = () => {
    setIsModalOpen(true);
  };

  return (
    <>
      <StickyContactBar />

      <TDSLeadModal
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
        productCategory={product.shortTitle}
      />

      <main>
        <ProductHero
          title={product.hero.title}
          subtitle={product.hero.subtitle}
          description={product.hero.description}
          image={product.hero.image}
          primaryCta={product.hero.primaryCta}
          secondaryCta={product.hero.secondaryCta}
          categoryName={product.shortTitle}
          onDownloadTDS={handleOpenTDSModal}
        />

        <DeepDiveTabs tabs={product.tabs} />

        <AccordionList
          title={product.applications.title}
          items={product.applications.items}
        />

        <TechSpecsTable
          columns={product.techSpecs.columns}
          rows={product.techSpecs.rows}
        />

        <ImpactStats />

        <IconGrid usps={product.usps} />

        <FAQAccordion faqs={product.faqs} />

        <CustomSolutionsCTA onDownloadTDS={handleOpenTDSModal} />
      </main>
    </>
  );
}
