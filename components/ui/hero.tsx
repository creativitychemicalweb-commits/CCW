import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative h-[80vh] bg-background overflow-hidden">
      {/* Background with subtle overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-soft-gray via-warm-beige to-soft-gray" />
      
      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,_rgba(0,0,0,0.15)_1px,_transparent_0)] bg-[length:20px_20px]" />
      </div>
      
      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4 max-w-6xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-4xl md:text-6xl font-bold text-deep-blue mb-6 leading-tight"
        >
          Empower Your Industry with{" "}
          <span className="bg-gradient-to-r from-vivid-teal to-brand bg-clip-text text-transparent">
            Sustainable Starch & Adhesive
          </span>{" "}
          Innovations
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-lg md:text-xl text-charcoal-gray max-w-4xl mb-8 leading-relaxed"
        >
          Creativity Chemical Solution leads the charge in bio-based, modified starches and 
          eco-friendly adhesives—reducing VOCs, enhancing bonding strength, and meeting global demands 
          for green manufacturing. From food thickening to packaging solutions, our high-purity products 
          deliver unmatched performance, international standards, and on-time results for a greener future.
        </motion.p>
        
        <motion.a
          href="/contact"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="inline-flex items-center justify-center bg-brand hover:bg-brand-foreground text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 hover:scale-105 hover:shadow-lg"
          aria-label="Contact us for innovative starch and adhesive solutions"
        >
          Contact Us
        </motion.a>
      </div>
      
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-vivid-teal/10 rounded-full blur-xl" />
      <div className="absolute bottom-20 right-10 w-32 h-32 bg-brand/10 rounded-full blur-xl" />
      <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-bright-yellow/10 rounded-full blur-lg" />
    </section>
  );
}