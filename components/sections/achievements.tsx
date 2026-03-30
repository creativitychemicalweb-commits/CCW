"use client";

import {
  Calendar,
  MapPin,
  Factory,
  Layers,
  Package,
  ShieldCheck,
  Globe,
  Cog
} from 'lucide-react';

const achievements = [
  {
    icon: Calendar,
    number: '12+',
    label: 'Years of Expertise',
    description: 'Since 2012',
    color: 'brand-teal'
  },
  {
    icon: MapPin,
    number: 'Pan-India',
    label: 'Dealers',
    description: 'Nationwide Network',
    color: 'brand-orange'
  },
  {
    icon: Factory,
    number: '100K',
    label: 'Tons Capacity',
    description: 'Annual Production',
    color: 'brand-teal'
  },
  {
    icon: Layers,
    number: '10+',
    label: 'Categories Served',
    description: 'Industry Sectors',
    color: 'brand-orange'
  },
  {
    icon: Package,
    number: '20+',
    label: 'Product Range',
    description: 'Diverse Portfolio',
    color: 'brand-teal'
  }
];

const complianceItems = [
  {
    icon: ShieldCheck,
    title: 'Superior Customer Support',
    description: 'Dedicated assistance for all your needs'
  },
  {
    icon: Globe,
    title: 'International Standards',
    description: 'Quality at par with global benchmarks'
  },
  {
    icon: Cog,
    title: 'Global Machinery',
    description: 'Equipment from top suppliers worldwide'
  }
];

export function Achievements() {
  return (
    <section className="py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="inline-block text-brand-teal font-semibold text-sm uppercase tracking-wider mb-4">
            Our Milestones
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-deep-blue mb-6">
            Our Achievements
          </h2>
          <p className="text-lg text-charcoal-gray max-w-3xl mx-auto">
            Celebrating milestones that reflect our commitment to excellence,
            innovation, and customer satisfaction in the chemical industry.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
            {achievements.map((achievement, index) => {
              const IconComponent = achievement.icon;
              const bgColor = achievement.color === 'brand-teal' ? 'bg-brand-teal' : 'bg-brand-orange';
              const textColor = achievement.color === 'brand-teal' ? 'text-brand-teal' : 'text-brand-orange';
              const shadowColor = achievement.color === 'brand-teal' ? 'shadow-brand-teal/20' : 'shadow-brand-orange/20';

              return (
                <div
                  key={index}
                  className="bg-white rounded-xl p-5 md:p-6 shadow-lg hover:shadow-xl transition-all duration-300 text-center group hover:-translate-y-1"
                >
                  <div className={`w-14 h-14 ${bgColor} rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg ${shadowColor}`}>
                    <IconComponent className="h-7 w-7 text-white" />
                  </div>

                  <div className={`text-2xl md:text-3xl font-bold mb-1 ${textColor}`}>
                    {achievement.number}
                  </div>

                  <h3 className="text-base font-semibold text-deep-blue mb-1">
                    {achievement.label}
                  </h3>

                  <p className="text-xs text-charcoal-gray">
                    {achievement.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-12 bg-white rounded-2xl p-6 md:p-8 shadow-xl">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-deep-blue mb-2">
                Quality & Compliance
              </h3>
              <p className="text-charcoal-gray">
                Meeting the highest standards of quality and regulatory compliance
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {complianceItems.map((item, index) => {
                const IconComponent = item.icon;
                return (
                  <div key={index} className="flex items-start gap-4 p-4 bg-slate-50 rounded-xl">
                    <div className="w-12 h-12 bg-brand-teal/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <IconComponent className="h-6 w-6 text-brand-teal" />
                    </div>
                    <div>
                      <div className="text-base font-semibold text-deep-blue mb-1">{item.title}</div>
                      <p className="text-sm text-charcoal-gray">{item.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
