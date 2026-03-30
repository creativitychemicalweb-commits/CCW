"use client";

import { motion } from "framer-motion";
import * as LucideIcons from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface USP {
  title: string;
  description: string;
  icon: string;
}

interface IconGridProps {
  usps: USP[];
}

export function IconGrid({ usps }: IconGridProps) {
  const getIcon = (iconName: string) => {
    const Icon = (LucideIcons as any)[iconName];
    return Icon ? <Icon className="w-10 h-10" /> : null;
  };

  return (
    <section className="py-16 bg-gradient-to-br from-vivid-teal/5 to-deep-blue/5">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-deep-blue">
            Why Choose Creativity Chemical Solution?
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            Our unique advantages that set us apart
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {usps.map((usp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full hover:shadow-xl transition-shadow border-t-4 border-vivid-teal">
                  <CardHeader>
                    <div className="flex items-start gap-4">
                      <div className="text-vivid-teal">
                        {getIcon(usp.icon)}
                      </div>
                      <CardTitle className="text-lg">{usp.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">{usp.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}