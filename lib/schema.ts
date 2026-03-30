import { ProductData, FAQ } from "@/src/types/product";

export interface ProductSchema {
  "@context": string;
  "@type": string;
  name: string;
  description: string;
  brand: {
    "@type": string;
    name: string;
  };
  manufacturer: {
    "@type": string;
    name: string;
    address: {
      "@type": string;
      addressLocality: string;
      addressRegion: string;
      addressCountry: string;
    };
  };
  category: string;
  image: string;
}

export interface FAQPageSchema {
  "@context": string;
  "@type": string;
  mainEntity: Array<{
    "@type": string;
    name: string;
    acceptedAnswer: {
      "@type": string;
      text: string;
    };
  }>;
}

export function generateProductSchema(product: ProductData, baseUrl: string): ProductSchema {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.hero.title,
    description: product.hero.description,
    brand: {
      "@type": "Brand",
      name: "Creativity Chemical Solution"
    },
    manufacturer: {
      "@type": "Organization",
      name: "Creativity Chemical Solution",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Salem",
        addressRegion: "Tamil Nadu",
        addressCountry: "IN"
      }
    },
    category: product.shortTitle,
    image: `${baseUrl}${product.hero.image}`
  };
}

export function generateFAQPageSchema(faqs: FAQ[]): FAQPageSchema {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(faq => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer
      }
    }))
  };
}

export function generateBreadcrumbSchema(
  items: Array<{ name: string; url: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url
    }))
  };
}
