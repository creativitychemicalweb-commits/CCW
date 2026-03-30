import type { Metadata } from "next";
import { ContactPageClient } from "@/components/contact/contact-page-client";

export const metadata: Metadata = {
  title: "Contact Us | Creativity Chemical Solution",
  description:
    "Get in touch with Creativity Chemical Solution for product inquiries, samples, quotes, and technical support. Serving industries across India from Salem and Coimbatore.",
  keywords: [
    "contact creativity chemical solution",
    "chemical manufacturer contact India",
    "starch powder inquiry",
    "industrial chemical quote",
    "Salem Coimbatore chemical supplier",
  ],
  openGraph: {
    title: "Contact Us | Creativity Chemical Solution",
    description:
      "Reach our team for product inquiries, technical specs, and custom formulation requests.",
    type: "website",
  },
};

export default function ContactPage() {
  return <ContactPageClient />;
}
