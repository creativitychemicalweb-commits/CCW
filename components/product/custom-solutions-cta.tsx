"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { FlaskConical, FileText, ArrowRight } from "lucide-react";

interface CustomSolutionsCTAProps {
  onDownloadTDS: () => void;
}

export function CustomSolutionsCTA({ onDownloadTDS }: CustomSolutionsCTAProps) {
  return (
    <section className="py-16 bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <div className="relative bg-white rounded-2xl shadow-2xl overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-brand-teal to-brand-orange" />
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-teal/5 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-brand-orange/5 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />

            <div className="relative p-8 md:p-12">
              <div className="flex flex-col lg:flex-row lg:items-center gap-8">
                <div className="flex-1">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-teal/10 text-brand-teal text-sm font-medium mb-4">
                    <FlaskConical className="w-4 h-4" />
                    Custom Formulations
                  </div>

                  <h2 className="text-2xl md:text-3xl font-bold text-deep-blue mb-4">
                    Need Custom Solutions?
                  </h2>

                  <p className="text-charcoal-gray leading-relaxed mb-6">
                    Our R&D team specializes in developing tailored formulations to meet your specific
                    requirements. Whether you need modified properties, custom packaging, or specialized
                    blends, we can engineer solutions that fit your exact specifications.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <Button
                      asChild
                      size="lg"
                      className="bg-brand-teal hover:bg-brand-teal/90 shadow-lg shadow-brand-teal/25"
                    >
                      <Link href="/contact" className="flex items-center gap-2">
                        <FlaskConical className="w-4 h-4" />
                        Request Formulation Sample
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </Button>

                    <Button
                      size="lg"
                      variant="outline"
                      className="border-brand-orange text-brand-orange hover:bg-brand-orange/10"
                      onClick={onDownloadTDS}
                    >
                      <FileText className="w-4 h-4 mr-2" />
                      Download TDS
                    </Button>
                  </div>
                </div>

                <div className="hidden lg:block flex-shrink-0">
                  <div className="relative w-48 h-48">
                    <div className="absolute inset-0 bg-gradient-to-br from-brand-teal/20 to-brand-orange/20 rounded-full animate-pulse" />
                    <div className="absolute inset-4 bg-white rounded-full shadow-inner flex items-center justify-center">
                      <FlaskConical className="w-16 h-16 text-brand-teal" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
