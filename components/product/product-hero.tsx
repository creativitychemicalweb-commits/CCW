"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Leaf, Zap } from "lucide-react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

interface ProductHeroProps {
  title: string;
  subtitle: string;
  description: string;
  image: string;
  primaryCta: string;
  secondaryCta: string;
  categoryName: string;
  onDownloadTDS?: () => void;
}

export function ProductHero({
  title,
  subtitle,
  description,
  image,
  primaryCta,
  secondaryCta,
  categoryName,
  onDownloadTDS
}: ProductHeroProps) {
  const handleSecondaryClick = (e: React.MouseEvent) => {
    if (secondaryCta.toLowerCase().includes('tds') || secondaryCta.toLowerCase().includes('download')) {
      e.preventDefault();
      onDownloadTDS?.();
    }
  };

  return (
    <section className="py-12 lg:py-20 bg-gradient-to-br from-white via-gray-50/50 to-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-6"
        >
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link href="/" className="text-charcoal-gray hover:text-vivid-teal">
                    Home
                  </Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link href="/products" className="text-charcoal-gray hover:text-vivid-teal">
                    Products
                  </Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage className="text-vivid-teal font-medium">
                  {categoryName}
                </BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center"
        >
          <div>
            <div className="flex flex-wrap gap-2 mb-4">
              <Badge className="bg-brand-teal/10 text-brand-teal border-brand-teal/20 hover:bg-brand-teal/20">
                <Leaf className="w-3 h-3 mr-1" />
                Sustainable
              </Badge>
              <Badge className="bg-brand-orange/10 text-brand-orange border-brand-orange/20 hover:bg-brand-orange/20">
                <Zap className="w-3 h-3 mr-1" />
                High Performance
              </Badge>
            </div>

            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 lg:mb-6 text-deep-blue leading-tight">
              {title}
            </h1>
            <p className="text-lg md:text-xl lg:text-2xl mb-4 lg:mb-6 text-vivid-teal font-medium">
              {subtitle}
            </p>
            <p className="text-base lg:text-lg leading-relaxed mb-6 lg:mb-8 text-charcoal-gray">
              {description}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <Button
                asChild
                size="lg"
                className="bg-brand-teal text-white hover:bg-brand-teal/90 shadow-lg shadow-brand-teal/25"
              >
                <Link href="/contact">{primaryCta}</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-brand-orange text-brand-orange hover:bg-brand-orange/10"
                onClick={handleSecondaryClick}
              >
                {secondaryCta}
              </Button>
            </div>
          </div>

          <div className="relative order-first lg:order-last">
            <div className="aspect-[4/3] relative rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src={image}
                alt={title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-deep-blue/20 via-transparent to-transparent" />
            </div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-brand-teal/10 rounded-full blur-2xl" />
            <div className="absolute -top-4 -left-4 w-32 h-32 bg-brand-orange/10 rounded-full blur-2xl" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
