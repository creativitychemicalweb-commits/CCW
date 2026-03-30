import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, ExternalLink } from "lucide-react";

export const metadata: Metadata = {
  title: "Sitemap | Creativity Chemical Solution",
  description:
    "A complete map of all pages on the Creativity Chemical Solution website.",
};

const sitemapSections = [
  {
    title: "Main Pages",
    links: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/about" },
      { label: "All Products", href: "/products" },
      { label: "Blog", href: "/blog" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    title: "Product Categories",
    links: [
      { label: "Food Grade Ingredients", href: "/products/food-grade-ingredients" },
      { label: "Paper & Industrial Solutions", href: "/products/paper-industrial-solutions" },
      { label: "Textile Sizing Solutions", href: "/products/textile-sizing-solutions" },
      { label: "Sustainable Packaging Solutions", href: "/products/sustainable-packaging-solutions" },
      { label: "Bio Polymers", href: "/products/bio-polymers" },
      { label: "Animal Nutrition", href: "/products/animal-nutrition" },
      { label: "Industrial Chemicals", href: "/products/industrial-chemicals" },
      { label: "Petroleum & Drilling Solutions", href: "/products/petroleum-drilling-solutions" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
      { label: "Sitemap", href: "/sitemap" },
    ],
  },
];

export default function SitemapPage() {
  return (
    <main className="bg-white">
      <section
        className="py-14"
        style={{ background: "linear-gradient(160deg, #f0fdf4 0%, #dcfce7 100%)" }}
      >
        <div className="container mx-auto px-4 lg:px-12">
          <nav className="flex items-center gap-2 text-sm text-green-700 mb-6" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-green-900 transition-colors">Home</Link>
            <ChevronRight className="h-3.5 w-3.5 opacity-50" />
            <span className="font-medium text-green-900">Sitemap</span>
          </nav>
          <h1 className="text-3xl md:text-4xl font-bold" style={{ color: "#14532d" }}>
            Sitemap
          </h1>
          <p className="text-green-700 mt-2 text-sm max-w-lg">
            A full directory of all pages available on creativitychemical.com.
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="container mx-auto px-4 lg:px-12 max-w-4xl">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {sitemapSections.map((section) => (
              <div key={section.title}>
                <h2
                  className="text-xs font-bold uppercase tracking-widest mb-4 pb-2 border-b"
                  style={{ color: "#15803d", borderColor: "rgba(22,163,74,0.2)" }}
                >
                  {section.title}
                </h2>
                <ul className="space-y-2.5">
                  {section.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="flex items-center gap-2 text-sm text-slate-600 hover:text-green-700 transition-colors group"
                      >
                        <ExternalLink className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity text-green-600" />
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
