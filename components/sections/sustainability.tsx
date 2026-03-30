"use client";

import { Award, Leaf, MapPin, Globe } from 'lucide-react';

const featureCards = [
  {
    icon: Award,
    title: 'Unrivaled Quality',
    description: 'Rigorous quality control at every stage ensures products that exceed industry standards and customer expectations.'
  },
  {
    icon: Leaf,
    title: 'Sustainability First',
    description: 'Eco-friendly manufacturing processes that minimize environmental impact while maintaining superior product quality.'
  },
  {
    icon: MapPin,
    title: 'Nationwide Reach',
    description: 'Pan-India distribution network with dealers across every major industrial hub for rapid, reliable delivery.'
  },
  {
    icon: Globe,
    title: 'Global Expertise',
    description: 'International-grade machinery and processes combined with deep local market knowledge and support.'
  }
];

export function Sustainability() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block text-brand-teal font-semibold text-sm uppercase tracking-wider mb-4">
              Our Commitment
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-deep-blue mb-6">
              Sustainability is Our Cornerstone
            </h2>
            <p className="text-lg text-charcoal-gray max-w-3xl mx-auto leading-relaxed">
              Committed to eco-friendly manufacturing and resource efficiency; sustainability
              is integral to the starch industry for safety, efficiency, and affordable food
              solutions. We believe responsible practices drive long-term success.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featureCards.map((card, index) => {
              const IconComponent = card.icon;
              return (
                <div
                  key={index}
                  className="bg-slate-50 rounded-2xl p-6 hover:shadow-xl transition-all duration-300 group text-center hover:-translate-y-1"
                >
                  <div className="w-16 h-16 bg-brand-orange rounded-full flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-brand-orange/30">
                    <IconComponent className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-deep-blue mb-3">
                    {card.title}
                  </h3>
                  <p className="text-sm text-charcoal-gray leading-relaxed">
                    {card.description}
                  </p>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
