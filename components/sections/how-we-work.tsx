"use client";

import {
  Search,
  Lightbulb,
  TestTube,
  Cog,
  Truck
} from 'lucide-react';

const steps = [
  {
    number: '01',
    title: 'Identify Business Problems',
    description: 'We analyze your specific industry requirements and identify how our starch products can solve your manufacturing challenges.',
    icon: Search
  },
  {
    number: '02',
    title: 'Develop Solution',
    description: 'Our R&D team formulates customized starch solutions tailored to your specific application needs.',
    icon: Lightbulb
  },
  {
    number: '03',
    title: 'Test in Collaboration',
    description: 'We work closely with your team to test and validate our products in your production environment.',
    icon: TestTube
  },
  {
    number: '04',
    title: 'Operationalize the Result',
    description: 'Implementation of our solutions into your production process with full technical support.',
    icon: Cog
  },
  {
    number: '05',
    title: 'Deliver on Time',
    description: 'Reliable supply chain management ensures consistent, on-time delivery of high-quality products.',
    icon: Truck
  }
];

export function HowWeWork() {
  return (
    <section className="py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="inline-block text-brand-teal font-semibold text-sm uppercase tracking-wider mb-4">
            Our Process
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-deep-blue mb-6">
            We Partner With You
          </h2>
          <p className="text-lg text-charcoal-gray max-w-3xl mx-auto">
            Our collaborative approach ensures that we understand your unique challenges
            and deliver tailored chemical solutions that drive your business forward.
          </p>
        </div>

        <div className="max-w-7xl mx-auto">
          <div className="hidden lg:block relative">
            <div className="absolute top-[52px] left-[10%] right-[10%] h-1 bg-gradient-to-r from-brand-teal/20 via-brand-teal to-brand-teal/20 rounded-full" />

            <div className="grid grid-cols-5 gap-4">
              {steps.map((step, index) => {
                const IconComponent = step.icon;
                return (
                  <div key={index} className="relative flex flex-col items-center">
                    <div className="relative z-10 mb-6">
                      <div className="w-[104px] h-[104px] bg-white rounded-full flex items-center justify-center shadow-xl border-4 border-brand-teal/20">
                        <div className="w-20 h-20 bg-gradient-to-br from-brand-teal to-brand-teal/80 rounded-full flex items-center justify-center">
                          <IconComponent className="h-10 w-10 text-white" />
                        </div>
                      </div>
                      <div className="absolute -top-2 -right-2 w-10 h-10 bg-brand-orange rounded-full flex items-center justify-center shadow-lg border-2 border-white">
                        <span className="text-white font-bold text-sm">{step.number}</span>
                      </div>
                    </div>

                    <div className="bg-white rounded-xl p-5 shadow-lg hover:shadow-xl transition-shadow duration-300 text-center h-full">
                      <h3 className="text-base font-bold text-deep-blue mb-3 leading-tight">
                        {step.title}
                      </h3>
                      <p className="text-sm text-charcoal-gray leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:hidden space-y-4">
            {steps.map((step, index) => {
              const IconComponent = step.icon;
              return (
                <div key={index} className="relative">
                  {index < steps.length - 1 && (
                    <div className="absolute left-[30px] top-[72px] bottom-0 w-0.5 bg-brand-teal/30" />
                  )}
                  <div className="bg-white rounded-xl p-5 shadow-lg flex items-start gap-4 relative z-10">
                    <div className="relative flex-shrink-0">
                      <div className="w-[60px] h-[60px] bg-gradient-to-br from-brand-teal to-brand-teal/80 rounded-full flex items-center justify-center">
                        <IconComponent className="h-7 w-7 text-white" />
                      </div>
                      <div className="absolute -top-1 -right-1 w-7 h-7 bg-brand-orange rounded-full flex items-center justify-center shadow border-2 border-white">
                        <span className="text-white font-bold text-xs">{step.number}</span>
                      </div>
                    </div>
                    <div className="flex-1 pt-1">
                      <h3 className="text-lg font-bold text-deep-blue mb-2">
                        {step.title}
                      </h3>
                      <p className="text-sm text-charcoal-gray leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
