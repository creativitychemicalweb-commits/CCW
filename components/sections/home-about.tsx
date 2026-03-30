import { Award, Leaf, Globe, Building } from "lucide-react";
import Image from "next/image";

export function HomeAbout() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-deep-blue mb-6">
                About Creativity Chemical Solution
              </h2>
              <div className="prose prose-lg max-w-none">
                <p className="text-charcoal-gray mb-6 leading-relaxed">
                  In the heart of Coimbatore, Tamil Nadu, Creativity Chemical
                  Solution stands as a beacon of innovation in the world of starch
                  and adhesive manufacturing. Since our inception in 2012, we have
                  redefined industry standards as a leading manufacturer and
                  wholesaler of Tapioca Starch, Maize Starch, Gum Powder, Dextrin
                  Powder, Liquid Glucose, and Bio-based Adhesives.
                </p>
                <p className="text-charcoal-gray mb-6 leading-relaxed">
                  Our mission is simple yet bold: to empower industries with
                  high-purity, sustainable solutions that drive performance and
                  progress. Our products—crafted with precision and sourced from
                  cutting-edge global machinery—meet international quality
                  benchmarks, delivering unmatched consistency for industries like
                  food, pharmaceuticals, paper, textiles, packaging, biofuel,
                  fireworks, and the ceramic industry.
                </p>
              </div>
            </div>

            <div className="relative flex justify-center">
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-br from-brand-teal/20 to-brand-orange/20 rounded-full blur-xl" />

                <div className="relative w-72 h-72 md:w-80 md:h-80">
                  <div className="absolute inset-0 rounded-full border-4 border-brand-teal/20" />
                  <div className="absolute inset-2 rounded-full border-2 border-brand-orange/30" />

                  <div className="absolute inset-4 rounded-full overflow-hidden shadow-xl">
                    <Image
                      src="/images/about-company.webp"
                      alt="Creativity Chemical Solution manufacturing facility"
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 288px, 320px"
                    />
                  </div>

                  <div className="absolute -top-2 -right-2 w-16 h-16 bg-brand-teal rounded-full flex items-center justify-center shadow-lg">
                    <span className="text-white font-bold text-sm">12+</span>
                  </div>
                  <div className="absolute -bottom-2 -left-2 w-20 h-20 bg-brand-orange rounded-full flex items-center justify-center shadow-lg">
                    <div className="text-center">
                      <span className="text-white font-bold text-lg block">2012</span>
                      <span className="text-white/80 text-xs">Est.</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center bg-gradient-to-r from-brand-teal/10 to-brand-orange/10 rounded-2xl p-12">
            <h3 className="text-2xl md:text-3xl font-bold text-brand-teal mb-6">
              Sustainability is Our Cornerstone
            </h3>
            <p className="text-lg text-charcoal-gray max-w-4xl mx-auto leading-relaxed mb-8">
              As industries pivot toward greener practices, we lead the charge
              with bio-based, modified starches and low-VOC adhesives that reduce
              environmental impact without compromising strength or versatility.
              Our state-of-the-art research and development facility fuels
              innovation, ensuring every product meets the evolving demands of a
              dynamic global market.
            </p>

            <div className="grid md:grid-cols-4 gap-8 mt-12">
              <div className="text-center group">
                <div className="w-16 h-16 bg-bright-yellow rounded-full flex items-center justify-center mx-auto mb-4 transition-transform duration-300 group-hover:scale-110 shadow-lg shadow-bright-yellow/30">
                  <Award className="h-8 w-8 text-white" />
                </div>
                <h4 className="font-semibold text-deep-blue mb-2">
                  Unrivaled Quality
                </h4>
                <p className="text-sm text-charcoal-gray">
                  Our Tapioca and Maize Starch set the global standard for purity
                  and performance
                </p>
              </div>
              <div className="text-center group">
                <div className="w-16 h-16 bg-bright-yellow rounded-full flex items-center justify-center mx-auto mb-4 transition-transform duration-300 group-hover:scale-110 shadow-lg shadow-bright-yellow/30">
                  <Leaf className="h-8 w-8 text-white" />
                </div>
                <h4 className="font-semibold text-deep-blue mb-2">
                  Sustainability First
                </h4>
                <p className="text-sm text-charcoal-gray">
                  Pioneering eco-friendly, bio-based solutions for a greener
                  planet
                </p>
              </div>
              <div className="text-center group">
                <div className="w-16 h-16 bg-bright-yellow rounded-full flex items-center justify-center mx-auto mb-4 transition-transform duration-300 group-hover:scale-110 shadow-lg shadow-bright-yellow/30">
                  <Globe className="h-8 w-8 text-white" />
                </div>
                <h4 className="font-semibold text-deep-blue mb-2">
                  Nationwide Reach
                </h4>
                <p className="text-sm text-charcoal-gray">
                  Well-established dealer network ensuring seamless access across
                  India
                </p>
              </div>
              <div className="text-center group">
                <div className="w-16 h-16 bg-bright-yellow rounded-full flex items-center justify-center mx-auto mb-4 transition-transform duration-300 group-hover:scale-110 shadow-lg shadow-bright-yellow/30">
                  <Building className="h-8 w-8 text-white" />
                </div>
                <h4 className="font-semibold text-deep-blue mb-2">
                  Global Expertise
                </h4>
                <p className="text-sm text-charcoal-gray">
                  Cutting-edge machinery sourced from top international suppliers
                </p>
              </div>
            </div>
          </div>

          <div className="mt-16 text-center">
            <h3 className="text-2xl md:text-3xl font-bold text-deep-blue mb-6">
              We Forge Partnerships
            </h3>
            <p className="text-lg text-charcoal-gray max-w-4xl mx-auto leading-relaxed">
              We don't just supply products; we forge partnerships. By
              understanding your challenges, developing tailored solutions, and
              delivering with unwavering reliability, we help industries thrive in
              a sustainable future. Join us in shaping tomorrow with solutions
              that blend quality, innovation, and environmental responsibility.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
