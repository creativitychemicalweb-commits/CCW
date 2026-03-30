"use client";

import { motion } from "framer-motion";
import { TrendingDown, Zap, DollarSign, Leaf } from "lucide-react";

interface StatItem {
  value: string;
  label: string;
  icon: React.ReactNode;
}

const defaultStats: StatItem[] = [
  {
    value: "30%",
    label: "Waste Reduction",
    icon: <TrendingDown className="w-5 h-5" />
  },
  {
    value: "25%",
    label: "Energy Savings",
    icon: <Zap className="w-5 h-5" />
  },
  {
    value: "20%",
    label: "Cost Savings",
    icon: <DollarSign className="w-5 h-5" />
  },
  {
    value: "40%",
    label: "Carbon Reduction",
    icon: <Leaf className="w-5 h-5" />
  }
];

interface ImpactStatsProps {
  stats?: StatItem[];
}

export function ImpactStats({ stats = defaultStats }: ImpactStatsProps) {
  return (
    <section className="py-16 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-teal/5 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-orange/5 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />

      <div className="container mx-auto px-4 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-deep-blue">
            Measurable Impact
          </h2>
          <p className="text-center text-charcoal-gray mb-12 max-w-3xl mx-auto">
            Our solutions deliver quantifiable results across sustainability and efficiency metrics
          </p>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="relative bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl hover:border-brand-teal/30 transition-all duration-300 h-full">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-teal to-brand-orange rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity" />

                  <div className="flex flex-col items-center text-center">
                    <div className="w-12 h-12 rounded-full bg-brand-teal/10 flex items-center justify-center text-brand-teal mb-4 group-hover:bg-brand-teal group-hover:text-white transition-colors">
                      {stat.icon}
                    </div>
                    <div className="text-3xl md:text-4xl font-bold text-deep-blue mb-2">
                      {stat.value}
                    </div>
                    <div className="text-sm text-charcoal-gray font-medium">
                      {stat.label}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
