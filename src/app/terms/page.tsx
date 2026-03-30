import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Terms of Service | Creativity Chemical Solution",
  description:
    "Terms and conditions governing the use of the Creativity Chemical Solution website and services.",
};

export default function TermsPage() {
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
            <span className="font-medium text-green-900">Terms of Service</span>
          </nav>
          <h1 className="text-3xl md:text-4xl font-bold" style={{ color: "#14532d" }}>
            Terms of Service
          </h1>
          <p className="text-green-700 mt-2 text-sm">Last updated: March 2025</p>
        </div>
      </section>

      <section className="py-14">
        <div className="container mx-auto px-4 lg:px-12 max-w-3xl prose prose-slate prose-headings:text-slate-800 prose-p:text-slate-600 prose-li:text-slate-600 prose-a:text-green-700">
          <p>
            By accessing or using the Creativity Chemical Solution website (creativitychemical.com),
            you agree to be bound by these Terms of Service. Please read them carefully before using
            our site.
          </p>

          <h2>1. Use of Website</h2>
          <p>
            This website is provided for informational and commercial inquiry purposes only. You agree
            not to misuse or attempt to disrupt the website, submit false or misleading information,
            or use automated tools to scrape or harvest data without prior written permission.
          </p>

          <h2>2. Product Information</h2>
          <p>
            All product descriptions, specifications, and technical data on this site are provided
            in good faith and are accurate to the best of our knowledge at the time of publication.
            However, they are subject to change without notice. Final product specifications are
            confirmed in writing at the time of order placement.
          </p>

          <h2>3. Intellectual Property</h2>
          <p>
            All content on this website — including text, images, logos, product names, and technical
            data — is the intellectual property of Creativity Chemical Solution unless otherwise
            noted. Reproduction or redistribution without prior written consent is prohibited.
          </p>

          <h2>4. Inquiries and Quotes</h2>
          <p>
            Submitting an inquiry or quote request through this website does not constitute a binding
            purchase order or contractual commitment by either party. All commercial agreements are
            subject to a formal purchase order and acceptance by Creativity Chemical Solution.
          </p>

          <h2>5. Limitation of Liability</h2>
          <p>
            Creativity Chemical Solution shall not be liable for any indirect, incidental, or
            consequential damages arising from the use of this website or reliance on its content.
            Our liability in any circumstance is limited to the value of the transaction in question.
          </p>

          <h2>6. Governing Law</h2>
          <p>
            These Terms of Service are governed by the laws of India. Any disputes shall be subject
            to the exclusive jurisdiction of courts in Coimbatore, Tamil Nadu, India.
          </p>

          <h2>7. Changes to These Terms</h2>
          <p>
            We reserve the right to update these Terms at any time. Continued use of the website
            following any changes constitutes acceptance of the revised terms.
          </p>

          <h2>8. Contact</h2>
          <p>
            For questions about these Terms, contact us at{" "}
            <a href="mailto:welcome@creativitychemical.com">welcome@creativitychemical.com</a> or visit our{" "}
            <Link href="/contact">Contact page</Link>.
          </p>
        </div>
      </section>
    </main>
  );
}
