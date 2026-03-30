import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/ui/header";
import { Footer } from "@/components/ui/footer";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";
import { GoogleAnalytics } from "@/components/ui/google-analytics";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://creativitychemical.com"),
  title: "Creativity Chemical Solution | India's Leading Bio-Based Starch & Adhesive Manufacturer",
  description:
    "Creativity Chemical Solution: India's leading manufacturer of high-purity, sustainable starch and adhesive solutions for food, paper, industrial chemicals, and textile industries with high quality.",
  keywords: [
    "starch powder manufacturer India",
    "bio-based adhesive solutions",
    "food grade starch",
    "industrial starch",
    "dextrin powder",
    "gum powder",
    "sustainable chemical manufacturer",
    "Salem chemical manufacturer",
    "Coimbatore starch manufacturer",
    "paper industry chemicals",
    "textile adhesive",
    "packaging starch",
  ],
  authors: [{ name: "Creativity Chemical Solution" }],
  openGraph: {
    title: "Creativity Chemical Solution | India's Leading Bio-Based Starch & Adhesive Manufacturer",
    description:
      "India's leading manufacturer of high-purity, sustainable starch and adhesive solutions for food, paper, industrial chemicals, and textile industries with high quality.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Header />
        {children}
        <Footer />
        <WhatsAppButton />
        <GoogleAnalytics />
      </body>
    </html>
  );
}
