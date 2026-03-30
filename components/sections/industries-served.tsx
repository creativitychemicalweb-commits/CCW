import {
  Package,
  FileText,
  Shirt,
  Box,
  Leaf,
  Heart,
  Fuel,
  Beaker,
  ArrowRight
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { products } from '@/src/data/products';
import { Button } from '@/components/ui/button';

const iconMap: { [key: string]: React.ComponentType<{ className?: string }> } = {
  'food': Package,
  'paper': FileText,
  'packaging': Box,
  'biopolymers': Leaf,
  'animal': Heart,
  'industrial': Beaker,
  'petroleum': Fuel,
  'textile': Shirt
};

const getKeyProducts = (product: typeof products[0]) => {
  const keyProducts: string[] = [];
  product.tabs.forEach((tab) => {
    tab.content.forEach((content) => {
      content.features.slice(0, 2).forEach((feature: string) => {
        const productName = feature.split(':')[0];
        keyProducts.push(productName);
      });
    });
  });
  return keyProducts.slice(0, 4);
};

const getApplications = (product: typeof products[0]) => {
  return product.applications.items.slice(0, 3).map((item) => item.title);
};

export function IndustriesServed() {
  return (
    <section className="py-20 bg-warm-beige">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="inline-block text-brand-teal font-semibold text-sm uppercase tracking-wider mb-4">
            Our Solutions
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-deep-blue mb-6">
            Product Categories
          </h2>
          <p className="text-lg text-charcoal-gray max-w-3xl mx-auto">
            Comprehensive range of specialized chemical solutions across diverse industries with
            high-quality starch, gum, and adhesive products tailored to your specific needs.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => {
            const IconComponent = iconMap[product.id] || Package;
            const keyProducts = getKeyProducts(product);
            const applications = getApplications(product);

            return (
              <Link
                key={product.id}
                href={`/products/${product.slug}`}
                className="group bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden block transform hover:-translate-y-1"
                aria-label={`Learn about ${product.shortTitle} solutions`}
              >
                <div className="relative h-44 overflow-hidden">
                  <Image
                    src={product.hero.image}
                    alt={product.shortTitle}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="absolute top-3 left-3">
                    <div className="w-10 h-10 bg-brand-teal rounded-lg flex items-center justify-center shadow-lg">
                      <IconComponent className="h-5 w-5 text-white" />
                    </div>
                  </div>
                  <div className="absolute bottom-3 left-3 right-3">
                    <h3 className="text-lg font-bold text-white">
                      {product.shortTitle}
                    </h3>
                  </div>
                </div>

                <div className="p-5">
                  <div className="mb-4">
                    <h4 className="text-xs font-semibold text-deep-blue uppercase tracking-wide mb-2">Key Products</h4>
                    <ul className="space-y-1.5">
                      {keyProducts.map((keyProduct, productIndex) => (
                        <li key={productIndex} className="flex items-start text-sm text-charcoal-gray">
                          <span className="w-1.5 h-1.5 bg-brand-teal rounded-full mr-2 mt-1.5 flex-shrink-0" />
                          <span className="line-clamp-1">{keyProduct}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xs font-semibold text-deep-blue uppercase tracking-wide mb-2">Applications</h4>
                    <div className="flex flex-wrap gap-1.5">
                      {applications.map((app, appIndex) => (
                        <span
                          key={appIndex}
                          className="text-xs bg-brand-teal/10 text-brand-teal px-2 py-1 rounded-full font-medium"
                        >
                          {app}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-brand-teal text-sm font-semibold group-hover:text-brand-orange transition-colors">
                      View Details
                    </span>
                    <ArrowRight className="h-4 w-4 text-brand-teal group-hover:text-brand-orange group-hover:translate-x-1 transition-all" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-16">
          <div className="bg-white rounded-2xl p-8 md:p-10 shadow-xl max-w-4xl mx-auto border border-slate-100">
            <div className="text-center">
              <h3 className="text-2xl md:text-3xl font-bold text-deep-blue mb-4">
                Need Custom Solutions?
              </h3>
              <p className="text-charcoal-gray mb-8 max-w-2xl mx-auto">
                Our team of experts can develop customized chemical solutions tailored to your specific
                industrial requirements. Contact us to discuss your needs.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  asChild
                  size="lg"
                  className="bg-brand-teal hover:bg-brand-teal/90 text-white px-8 py-6 text-base font-semibold shadow-lg shadow-brand-teal/25"
                >
                  <Link href="/contact">
                    Get Custom Quote
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="border-2 border-deep-blue text-deep-blue hover:bg-deep-blue hover:text-white px-8 py-6 text-base font-semibold"
                >
                  <Link href="/products">
                    View All Products
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
