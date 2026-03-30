"use client";

import Link from "next/link";
import Image from "next/image";
import { Separator } from "@/components/ui/separator";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowRight
} from "lucide-react";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Products", href: "/products" },
  { name: "Blog", href: "/blog" },
  { name: "Contact", href: "/contact" },
];

const productCategories = [
  { name: "Food Products", href: "/products/food-grade-ingredients" },
  { name: "Paper Products", href: "/products/paper-industrial-solutions" },
  { name: "Textile Products", href: "/products/textile-sizing-solutions" },
  { name: "Packaging Products", href: "/products/sustainable-packaging-solutions" },
  { name: "Bio Polymers", href: "/products/bio-polymers" },
  { name: "Animal Nutrition", href: "/products/animal-nutrition" },
  { name: "Industrial Chemicals", href: "/products/industrial-chemicals" },
  { name: "Petroleum & Drilling", href: "/products/petroleum-drilling-solutions" },
];

export function Footer() {
  return (
    <footer id="contact" className="bg-gradient-to-br from-brand-teal/10 to-brand-teal/5 border-t border-brand-teal/20">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-6">
            <Link href="/" className="inline-flex items-center gap-3">
              <Image
                src="/images/Creativity_Chemical_solution_-_logo.webp"
                alt="Creativity Chemical Solution"
                width={56}
                height={56}
                className="h-14 w-14 object-contain flex-shrink-0"
              />
              <div>
                <div className="text-base font-bold text-deep-blue leading-tight">
                  Creativity Chemical Solution
                </div>
                <div className="text-xs text-brand-teal font-medium mt-0.5">
                  Starch & Chemical Manufacturer
                </div>
              </div>
            </Link>
            <p className="text-sm text-charcoal-gray leading-relaxed">
              Leading manufacturer and wholesaler of high-quality starch powder,
              gum powder, and dextrin powder since 2012. Serving industries
              across India with innovative chemical solutions.
            </p>
          </div>

          <div className="space-y-6">
            <h4 className="text-base font-semibold text-deep-blue">Quick Links</h4>
            <nav className="space-y-3">
              {quickLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="flex items-center text-sm text-charcoal-gray hover:text-brand-teal transition-colors duration-200 group"
                >
                  <ArrowRight className="h-3 w-3 mr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-brand-teal" />
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>

          <div className="space-y-6">
            <h4 className="text-base font-semibold text-deep-blue">Our Products</h4>
            <nav className="space-y-3">
              {productCategories.map((category) => (
                <Link
                  key={category.name}
                  href={category.href}
                  className="flex items-center text-sm text-charcoal-gray hover:text-brand-teal transition-colors duration-200 group"
                >
                  <ArrowRight className="h-3 w-3 mr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-brand-teal" />
                  {category.name}
                </Link>
              ))}
            </nav>
          </div>

          <div className="space-y-6">
            <h4 className="text-base font-semibold text-deep-blue">Contact Info</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-brand-teal/20 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                  <MapPin className="h-4 w-4 text-brand-teal" />
                </div>
                <div className="text-sm text-charcoal-gray">
                  <p>122, Thotta Salai Kilakku,</p>
                  <p>Power House Road, Puttu Vikki Perur,</p>
                  <p>Perur, Coimbatore - 641010,</p>
                  <p>Tamil Nadu, India</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-brand-teal/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="h-4 w-4 text-brand-teal" />
                </div>
                <div className="text-sm text-charcoal-gray">
                  <p>+91-9842478555 (Primary)</p>
                  <p>+91-8610969943 (Secondary)</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-brand-teal/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail className="h-4 w-4 text-brand-teal" />
                </div>
                <Link
                  href="mailto:welcome@creativitychemical.com"
                  className="text-sm text-charcoal-gray hover:text-brand-teal transition-colors duration-200"
                >
                  welcome@creativitychemical.com
                </Link>
              </div>

              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-brand-teal/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Clock className="h-4 w-4 text-brand-teal" />
                </div>
                <div className="text-sm text-charcoal-gray">
                  <p>Mon - Sat: 9:00 AM - 6:00 PM</p>
                  <p>Sunday: Closed</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Separator className="bg-brand-teal/20" />

      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
          <div className="text-sm text-charcoal-gray text-center md:text-left">
            <p>© 2025 Creativity Chemical Solution. All rights reserved.</p>
            <p className="mt-1">Established 2012</p>
          </div>

          <div className="flex items-center space-x-6 text-sm text-charcoal-gray">
            <Link href="/privacy" className="hover:text-brand-teal transition-colors duration-200">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-brand-teal transition-colors duration-200">
              Terms of Service
            </Link>
            <Link href="/sitemap" className="hover:text-brand-teal transition-colors duration-200">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
