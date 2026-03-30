import { notFound } from "next/navigation";
import { Metadata } from "next";
import { getProductBySlug, getAllProductSlugs } from "@/src/data/products";
import { ProductPageClient } from "@/components/product/product-page-client";
import { generateProductSchema, generateFAQPageSchema, generateBreadcrumbSchema } from "@/lib/schema";

interface PageProps {
  params: {
    slug: string;
  };
}

const DEDICATED_PAGES: string[] = [];

export function generateStaticParams() {
  const slugs = getAllProductSlugs().filter(
    (slug) => !DEDICATED_PAGES.includes(slug)
  );
  return slugs.map((slug) => ({
    slug,
  }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const product = getProductBySlug(params.slug);

  if (!product) {
    return {
      title: "Product Not Found",
    };
  }

  return {
    title: `${product.shortTitle} | Creativity Chemical Solution`,
    description: product.hero.description,
    openGraph: {
      title: `${product.shortTitle} | Creativity Chemical Solution`,
      description: product.hero.description,
      images: [product.hero.image],
    },
  };
}

export default function ProductPage({ params }: PageProps) {
  const product = getProductBySlug(params.slug);

  if (!product) {
    notFound();
  }

  const baseUrl = "https://creativitychemical.com";
  const productSchema = generateProductSchema(product, baseUrl);
  const faqSchema = generateFAQPageSchema(product.faqs);
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: `${baseUrl}/` },
    { name: "Products", url: `${baseUrl}/products` },
    { name: product.shortTitle, url: `${baseUrl}/products/${product.slug}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <ProductPageClient product={product} />
    </>
  );
}
