import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy | Creativity Chemical Solution",
  description:
    "Learn how Creativity Chemical Solution collects, uses, and protects your personal information.",
};

export default function PrivacyPage() {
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
            <span className="font-medium text-green-900">Privacy Policy</span>
          </nav>
          <h1 className="text-3xl md:text-4xl font-bold" style={{ color: "#14532d" }}>
            Privacy Policy
          </h1>
          <p className="text-green-700 mt-2 text-sm">Last updated: March 2025</p>
        </div>
      </section>

      <section className="py-14">
        <div className="container mx-auto px-4 lg:px-12 max-w-3xl prose prose-slate prose-headings:text-slate-800 prose-p:text-slate-600 prose-li:text-slate-600 prose-a:text-green-700">
          <h2>1. Information We Collect</h2>
          <p>
            When you submit an inquiry, request a sample, or download a technical data sheet through
            our website, we collect the following information:
          </p>
          <ul>
            <li>Full name and email address</li>
            <li>Company name and phone number (optional)</li>
            <li>Product category of interest and request type</li>
            <li>Any message or inquiry you submit</li>
          </ul>
          <p>
            We may also collect anonymised usage data such as pages visited, browser type, and
            referring URLs through standard server logs and analytics tools, to improve our website
            experience.
          </p>

          <h2>2. How We Use Your Information</h2>
          <p>We use your information solely to:</p>
          <ul>
            <li>Respond to your product inquiry or quote request</li>
            <li>Send you requested technical documentation or samples</li>
            <li>Improve our website content and user experience</li>
            <li>Comply with legal obligations where applicable</li>
          </ul>
          <p>
            We do not sell, rent, or share your personal information with third parties for marketing
            purposes.
          </p>

          <h2>3. Data Retention</h2>
          <p>
            We retain your contact information only for as long as necessary to fulfil the purpose
            for which it was collected, or as required by applicable law. Inquiry records are
            generally kept for up to 2 years.
          </p>

          <h2>4. Data Security</h2>
          <p>
            Your data is stored in secure, access-controlled databases. We use industry-standard
            encryption (TLS/SSL) for all data transmitted between your browser and our servers. Only
            authorised personnel have access to submitted inquiry data.
          </p>

          <h2>5. Cookies</h2>
          <p>
            Our website may use essential cookies to improve functionality and user experience. We do
            not use advertising or tracking cookies. You can disable cookies in your browser settings
            at any time.
          </p>

          <h2>6. Your Rights</h2>
          <p>
            You have the right to request access to, correction of, or deletion of any personal data
            we hold about you. To exercise these rights, please contact us at{" "}
            <a href="mailto:welcome@creativitychemical.com">welcome@creativitychemical.com</a>.
          </p>

          <h2>7. Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. Any changes will be posted on this
            page with a revised date. Continued use of our website after changes are posted constitutes
            acceptance of the updated policy.
          </p>

          <h2>8. Contact Us</h2>
          <p>
            For any privacy-related questions or requests, please reach us at:
          </p>
          <ul>
            <li>Email: <a href="mailto:welcome@creativitychemical.com">welcome@creativitychemical.com</a></li>
            <li>Phone: <a href="tel:+919842478555">+91-9842478555</a></li>
            <li>Address: 122, Thotta Salai Kilakku, Perur, Coimbatore – 641010, Tamil Nadu, India</li>
          </ul>
        </div>
      </section>
    </main>
  );
}
