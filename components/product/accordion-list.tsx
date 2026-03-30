"use client";

import { motion } from "framer-motion";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import {
  Utensils,
  Candy,
  FileBox,
  Truck,
  Pill,
  Fish,
  Droplet,
  Shirt,
  Printer,
  Factory,
  FlaskConical,
  Layers,
  Leaf,
  Cpu,
  Milk,
  Egg,
  Settings,
  Flame,
  ShieldCheck
} from "lucide-react";

interface ApplicationItem {
  title: string;
  challenge: string;
  solution: string;
}

interface AccordionListProps {
  title: string;
  items: ApplicationItem[];
}

const industryIcons: Record<string, React.ReactNode> = {
  "Bakery": <Utensils className="w-5 h-5" />,
  "Confectionery": <Candy className="w-5 h-5" />,
  "Sauces & Dressings": <FlaskConical className="w-5 h-5" />,
  "Kraft Paper": <FileBox className="w-5 h-5" />,
  "Writing Paper": <Printer className="w-5 h-5" />,
  "Duplex Board": <Layers className="w-5 h-5" />,
  "E-Commerce": <Truck className="w-5 h-5" />,
  "Food/Pharma": <Pill className="w-5 h-5" />,
  "Export": <Truck className="w-5 h-5" />,
  "Flexible Packaging": <Layers className="w-5 h-5" />,
  "Rigid Cutlery": <Utensils className="w-5 h-5" />,
  "3D Printing": <Cpu className="w-5 h-5" />,
  "Dairy Cattle": <Milk className="w-5 h-5" />,
  "Poultry": <Egg className="w-5 h-5" />,
  "Aqua Feed": <Fish className="w-5 h-5" />,
  "Denim Wash": <Shirt className="w-5 h-5" />,
  "ETP": <Droplet className="w-5 h-5" />,
  "Hatcheries": <Egg className="w-5 h-5" />,
  "Onshore": <Factory className="w-5 h-5" />,
  "Offshore/HTHP": <Flame className="w-5 h-5" />,
  "Sensitive Zones": <Leaf className="w-5 h-5" />,
  "Air Jet Looms": <Settings className="w-5 h-5" />,
  "Denim Mfg": <Shirt className="w-5 h-5" />,
  "Printing": <Printer className="w-5 h-5" />,
};

function getIndustryIcon(title: string): React.ReactNode {
  return industryIcons[title] || <ShieldCheck className="w-5 h-5" />;
}

export function AccordionList({ title, items }: AccordionListProps) {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-deep-blue">
            Industrial Applications Guide
          </h2>
          <p className="text-center text-charcoal-gray mb-12 max-w-3xl mx-auto">
            Real-world solutions to industry challenges
          </p>

          <div className="max-w-4xl mx-auto">
            <Accordion type="single" collapsible className="w-full space-y-3">
              {items.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <AccordionItem
                    value={`item-${index}`}
                    className="border rounded-lg px-4 bg-gray-50/50 hover:bg-gray-50 transition-colors"
                  >
                    <AccordionTrigger className="text-left hover:no-underline group py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-brand-teal/10 flex items-center justify-center text-brand-teal group-hover:bg-brand-teal group-hover:text-white transition-colors">
                          {getIndustryIcon(item.title)}
                        </div>
                        <span className="font-semibold text-deep-blue group-hover:text-brand-teal transition-colors">
                          {item.title}
                        </span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className="space-y-4 pt-2 pb-4 pl-13">
                        <div className="flex gap-3 p-4 rounded-lg bg-amber-50 border border-amber-200">
                          <div className="flex-shrink-0">
                            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-amber-500 text-white text-xs font-bold">
                              !
                            </span>
                          </div>
                          <div>
                            <p className="font-semibold text-amber-800 mb-1 text-sm">
                              The Challenge
                            </p>
                            <p className="text-amber-900 text-sm">{item.challenge}</p>
                          </div>
                        </div>
                        <div className="flex gap-3 p-4 rounded-lg bg-brand-teal/5 border border-brand-teal/20">
                          <div className="flex-shrink-0">
                            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-brand-teal text-white text-xs font-bold">
                              &#10003;
                            </span>
                          </div>
                          <div>
                            <p className="font-semibold text-brand-teal mb-1 text-sm">
                              Our Solution
                            </p>
                            <p className="text-charcoal-gray text-sm">{item.solution}</p>
                          </div>
                        </div>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                </motion.div>
              ))}
            </Accordion>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
