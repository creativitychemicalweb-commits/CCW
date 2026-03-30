"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { products } from "@/src/data/products";
import { ArrowRight } from "lucide-react";
import { StickyContactBar } from "@/components/ui/sticky-contact-bar";

export default function ProductsPage() {
  return (
    <>
      <StickyContactBar />

      <main>
        <section className="py-16 bg-gradient-to-br from-white via-gray-50/50 to-white">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h1 className="text-4xl md:text-5xl font-bold mb-4 text-deep-blue">
                Our Product Categories
              </h1>
              <p className="text-lg text-charcoal-gray max-w-3xl mx-auto">
                Discover our comprehensive range of industrial chemicals, starches, and specialty products
                engineered for performance across multiple industries.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {products.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Link
                    href={`/products/${product.slug}`}
                    className="group block h-full"
                  >
                    <div className="relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 h-full border border-gray-100 hover:border-brand-teal/30">
                      <div className="aspect-[4/3] relative overflow-hidden">
                        <Image
                          src={product.hero.image}
                          alt={product.shortTitle}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-deep-blue/60 via-deep-blue/20 to-transparent" />
                        <div className="absolute bottom-4 left-4 right-4">
                          <h2 className="text-xl font-bold text-white mb-1">
                            {product.shortTitle}
                          </h2>
                        </div>
                      </div>

                      <div className="p-5">
                        <p className="text-sm text-charcoal-gray mb-4 line-clamp-2">
                          {product.hero.subtitle}
                        </p>

                        <div className="flex items-center text-brand-teal font-medium text-sm group-hover:gap-2 transition-all">
                          <span>View Products</span>
                          <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
