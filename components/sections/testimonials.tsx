"use client";

import { Star, Quote, Users, ThumbsUp, Factory, Award } from 'lucide-react';

const testimonials = [
  {
    name: 'Sahana',
    company: 'Food Processing Company',
    location: 'India',
    testimonial: 'Thank you for prompt response and wonderful customer service!',
    rating: 5,
    initials: 'SI'
  },
  {
    name: 'Aakil',
    company: 'Manufacturing Solutions',
    location: 'Malaysia',
    testimonial: '100% satisfied with responsiveness and quality improvements.',
    rating: 5,
    initials: 'AM'
  },
  {
    name: 'Dhanvin',
    company: 'Paper Industries',
    location: 'Dubai',
    testimonial: 'Satisfied with quality of paper starch.',
    rating: 5,
    initials: 'DD'
  }
];

const stats = [
  {
    value: '500+',
    label: 'Happy Clients',
    icon: Users
  },
  {
    value: '98%',
    label: 'Satisfaction Rate',
    icon: ThumbsUp
  },
  {
    value: '100K+',
    label: 'Tonnes / Year',
    icon: Factory
  },
  {
    value: '15+',
    label: 'Industry Awards',
    icon: Award
  }
];

export function Testimonials() {
  return (
    <section className="py-20 bg-warm-beige">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="inline-block text-brand-teal font-semibold text-sm uppercase tracking-wider mb-4">
            Testimonials
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-deep-blue mb-6">
            Happy Customers & Clients
          </h2>
          <p className="text-lg text-charcoal-gray max-w-3xl mx-auto">
            Our commitment to quality and service excellence has earned us the trust
            and satisfaction of clients across diverse industries worldwide.
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 relative group"
              >
                <div className="absolute -top-4 left-6">
                  <div className="w-10 h-10 bg-brand-orange rounded-full flex items-center justify-center shadow-lg">
                    <Quote className="h-5 w-5 text-white" />
                  </div>
                </div>

                <div className="flex items-center mb-4 pt-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-brand-orange fill-current" />
                  ))}
                </div>

                <p className="text-charcoal-gray mb-6 leading-relaxed text-lg">
                  &ldquo;{testimonial.testimonial}&rdquo;
                </p>

                <div className="flex items-center pt-4 border-t border-slate-100">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-brand-teal to-brand-teal/80 flex items-center justify-center mr-4">
                    <span className="text-white font-bold text-sm">{testimonial.initials}</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-deep-blue">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-charcoal-gray">
                      {testimonial.company}
                    </p>
                    <p className="text-xs text-brand-teal font-medium">
                      {testimonial.location}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-2xl p-8 md:p-10 shadow-xl">
            <div className="text-center mb-10">
              <h3 className="text-2xl md:text-3xl font-bold text-deep-blue mb-3">
                Trusted by Industry Leaders
              </h3>
              <p className="text-charcoal-gray">
                Join hundreds of satisfied customers who rely on our quality products and services
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
              {stats.map((stat, index) => {
                const IconComponent = stat.icon;
                return (
                  <div key={index} className="text-center group">
                    <div className="w-14 h-14 bg-brand-teal/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-brand-teal transition-colors duration-300">
                      <IconComponent className="h-7 w-7 text-brand-teal group-hover:text-white transition-colors duration-300" />
                    </div>
                    <div className="text-3xl md:text-4xl font-bold text-brand-teal mb-1">
                      {stat.value}
                    </div>
                    <div className="text-sm text-charcoal-gray font-medium">
                      {stat.label}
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
