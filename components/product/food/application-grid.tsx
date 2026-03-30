import Image from "next/image";

const applications = [
  {
    industry: "Bakery Industry",
    emoji: "🥖",
    image: "https://images.pexels.com/photos/1775043/pexels-photo-1775043.jpeg",
    challenge: "Staling, lack of volume, and dense crumb structure in commercial bread and cakes.",
    solution:
      "Our Maize Starch dilutes gluten for a softer, more tender cake crumb. Dextrose Monohydrate is the preferred yeast fermentation fuel — ensuring maximum rise and consistent crumb. Ammonium Bicarbonate creates the perfect airy crunch in crackers and biscuits without leaving a salty residue.",
    products: ["Maize Starch", "Dextrose Monohydrate", "Ammonium Bicarbonate", "Maltodextrin"],
    accentColor: "#d97706",
    bgColor: "rgba(217,119,6,0.06)",
    borderColor: "rgba(217,119,6,0.2)",
  },
  {
    industry: "Confectionery Industry",
    emoji: "🍬",
    image: "https://images.pexels.com/photos/239578/pexels-photo-239578.jpeg",
    challenge: "Sugar bloom, graininess in hard candies, and loss of chewiness in gummies over time.",
    solution:
      "High-DE Liquid Glucose inhibits sucrose crystallisation — guaranteeing a smooth, glass-like texture in hard candies. Tapioca Starch is the gold standard for jelly candies, providing a clean bite, transparent appearance, and freeze-thaw stability in chocolate moulding.",
    products: ["Liquid Glucose", "Tapioca Starch", "Sorbitol", "Dextrose Anhydrous"],
    accentColor: "#be185d",
    bgColor: "rgba(190,24,93,0.06)",
    borderColor: "rgba(190,24,93,0.2)",
  },
  {
    industry: "Sauces, Dressings & Ketchup",
    emoji: "🥫",
    image: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg",
    challenge: "Syneresis (water weeping), phase separation, and viscosity breakdown during storage and transport.",
    solution:
      "Our Modified Starches combined with Xanthan Gum create a robust, heat-stable emulsion network that withstands acid, heat, and shear forces. Keeps ketchup smooth and dressings perfectly suspended through the entire shelf life — including after freeze-thaw cycles.",
    products: ["Modified Maize Starch", "Xanthan Gum", "Citric Acid", "Food Stabilisers"],
    accentColor: "#dc2626",
    bgColor: "rgba(220,38,38,0.06)",
    borderColor: "rgba(220,38,38,0.2)",
  },
  {
    industry: "Processed Meats",
    emoji: "🥩",
    image: "https://images.pexels.com/photos/65175/pexels-photo-65175.jpeg",
    challenge: "Moisture loss during cooking (cook loss / shrinkage), reducing product yield and juiciness.",
    solution:
      "Potato Starch's high water-binding capacity is unsurpassed in meat applications — retaining water within the meat matrix and improving yield significantly. Combined with Whey Powders for added protein and browning, our inputs maximise juiciness and quality in sausages, nuggets, and formed meat products.",
    products: ["Potato Starch", "Whey Powders", "Pre-Gelatinised Starch", "Sodium Benzoate"],
    accentColor: "#16a34a",
    bgColor: "rgba(22,163,74,0.06)",
    borderColor: "rgba(22,163,74,0.2)",
  },
];

export function ApplicationGrid() {
  return (
    <section
      className="py-20"
      style={{
        background: "linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%)",
      }}
    >
      <div className="container mx-auto px-4 lg:px-12">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span
            className="inline-block text-xs font-bold uppercase tracking-widest mb-3 px-3 py-1.5 rounded-full"
            style={{ background: "rgba(15,23,42,0.08)", color: "#334155" }}
          >
            Industrial Applications
          </span>
          <h2
            className="text-3xl md:text-4xl font-extrabold mb-4"
            style={{ color: "#0f172a" }}
          >
            Engineered for Every Food Sector
          </h2>
          <p className="text-slate-500 text-base leading-relaxed">
            From bakeries to meat processors — our ingredients are the invisible
            force behind the products your customers love.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {applications.map((app) => (
            <div
              key={app.industry}
              className="rounded-2xl overflow-hidden border bg-white"
              style={{ borderColor: app.borderColor, boxShadow: "0 4px 24px rgba(0,0,0,0.06)" }}
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={app.image}
                  alt={`${app.industry} — food ingredient applications`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background: `linear-gradient(to bottom, transparent 30%, rgba(0,0,0,0.65) 100%)`,
                  }}
                />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <h3 className="text-lg font-extrabold text-white">{app.industry}</h3>
                  <span className="text-2xl">{app.emoji}</span>
                </div>
              </div>

              <div className="p-6">
                <div
                  className="rounded-xl px-4 py-3.5 mb-4 border"
                  style={{
                    background: "rgba(220,38,38,0.05)",
                    borderColor: "rgba(220,38,38,0.2)",
                  }}
                >
                  <p
                    className="text-xs font-bold uppercase tracking-wider mb-1"
                    style={{ color: "#dc2626" }}
                  >
                    The Challenge
                  </p>
                  <p className="text-sm text-slate-700 leading-relaxed">{app.challenge}</p>
                </div>

                <div
                  className="rounded-xl px-4 py-3.5 mb-5 border"
                  style={{
                    background: app.bgColor,
                    borderColor: app.borderColor,
                  }}
                >
                  <p
                    className="text-xs font-bold uppercase tracking-wider mb-1"
                    style={{ color: app.accentColor }}
                  >
                    The Solution
                  </p>
                  <p className="text-sm text-slate-700 leading-relaxed">{app.solution}</p>
                </div>

                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-2">
                    Key Inputs
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {app.products.map((prod) => (
                      <span
                        key={prod}
                        className="text-xs font-medium px-2.5 py-1 rounded-full border"
                        style={{
                          background: app.bgColor,
                          borderColor: app.borderColor,
                          color: app.accentColor,
                        }}
                      >
                        {prod}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
