import Image from "next/image";

const starchProducts = [
  {
    name: "Maize Starch (Corn Starch)",
    spec: "<0.3% protein",
    summary: "Cereal starch with distinct flavor, short texture, and opaque gel on cooling.",
    points: [
      { label: "Thickening Power", detail: "Primary viscosity builder in soups, gravies, and custard powder. Gelatinises at higher temps — ideal for canning." },
      { label: "Anti-Caking Agent", detail: "In powdered sugar and baking powder, absorbs moisture to ensure free-flow properties." },
      { label: "Crisping Agent", detail: "Inhibits gluten formation in batters and breading, creating a lighter, crispier crust for fried foods." },
    ],
  },
  {
    name: "Tapioca Starch",
    spec: "High amylopectin",
    summary: "Extracted from cassava roots. Celebrated for bland flavor profile and glossy, clear finish.",
    points: [
      { label: "Clean Flavor Release", detail: "Does not mask delicate flavors — ideal for fruit fillings and dairy products." },
      { label: "Elastic Texture", detail: "Provides a unique chewy texture essential for gummy confections and gluten-free baking." },
      { label: "Freeze-Thaw Stability", detail: "Resists retrogradation (weeping) better than cereal starches — maintains texture in frozen ready-meals." },
    ],
  },
  {
    name: "Potato Starch",
    spec: "Low gelatinisation temp",
    summary: "Largest granule size among commercial starches. Extremely high water-binding capacity.",
    points: [
      { label: "High Binding Power", detail: "Exceptional binding in sausages and nuggets — retains water and improves juiciness." },
      { label: "Energy Efficient", detail: "Lower gelatinisation temperature means faster thickening, saving energy during processing." },
    ],
  },
  {
    name: "Pre-Gelatinised Starch",
    spec: "Instant solubility",
    summary: "Physically modified to be cold-water soluble — no cooking required.",
    points: [
      { label: "Instant Applications", detail: "Perfect for instant puddings, soup mixes, and bakery fillings where heat processing is not feasible." },
      { label: "Immediate Viscosity", detail: "Allows immediate viscosity development in cold water — critical for cold-fill manufacturing lines." },
    ],
  },
];

const sweeteners = [
  {
    name: "Liquid Glucose",
    spec: "High-DE Syrup",
    summary: "An aqueous solution of nutritive saccharides from starch hydrolysis. High-DE glucose syrups prevent sucrose from crystallising in hard candies — ensuring a smooth, glass-like texture.",
    points: [
      { label: "Crystallisation Control", detail: "Prevents sucrose crystallising in hard candies and toffees for a smooth, glass-like texture." },
      { label: "Humectancy", detail: "Retains moisture in soft candies and marshmallows to prevent premature drying." },
      { label: "Body & Mouthfeel", detail: "Adds richness to syrups and jams without excess sweetness." },
    ],
  },
  {
    name: "Dextrose Monohydrate & Anhydrous",
    spec: "Fermentation Fuel",
    summary: "Pure D-glucose in two forms. Monohydrate dissolves fast with a cooling effect. Anhydrous is 99.5% pure for moisture-critical applications.",
    points: [
      { label: "Fermentation", detail: "Preferred yeast energy source — ensures rapid, consistent fermentation in bakery." },
      { label: "Maillard Browning", detail: "Promotes golden crusts and roasted flavour in baked goods." },
      { label: "Cooling Sensation", detail: "Monohydrate delivers a refreshing cooling effect in fondants and fillings." },
    ],
  },
  {
    name: "Maltodextrin",
    spec: "DE < 20",
    summary: "A hydrolysed starch with low sweetness. Neutral taste and high solubility make it an ideal carrier and texturiser.",
    points: [
      { label: "Fat Mimetic", detail: "Creates creamy mouthfeel in low-fat dairy and dressings." },
      { label: "Spray-Dry Carrier", detail: "Excellent carrier for flavours and seasonings in spray-dried applications." },
      { label: "Bulking Agent", detail: "Ideal volume-filler in artificial sweetener blends (stevia, sucralose)." },
    ],
  },
  {
    name: "Sorbitol",
    spec: "Sugar-Free",
    summary: "A sugar alcohol (polyol) providing sweetness without spiking blood sugar. Widely used in diabetic and diet-friendly formulations.",
    points: [
      { label: "Dental Safety", detail: "Provides sweetness in chewing gums while preventing cavities." },
      { label: "Diabetic Applications", detail: "Ideal for diabetic jams, confections, and functional foods." },
      { label: "Moisture Retention", detail: "Prevents staling in cakes by retaining water through the shelf life." },
    ],
  },
];

const additiveGroups = [
  {
    category: "Preservatives & Antioxidants",
    accentColor: "#16a34a",
    borderColor: "#bbf7d0",
    openBg: "#dcfce7",
    tagColor: "#14532d",
    tagBg: "#bbf7d0",
    items: [
      { name: "Kemin Antioxidants", spec: "Shelf Life", detail: "Prevents fat and oil oxidation in fried snacks and bakery. Extends shelf life significantly by blocking rancidity." },
      { name: "Citric Acid", spec: "pH Control", detail: "Dual function: adds tartness as a flavour enhancer and lowers pH to inhibit microbial growth in beverages and jams." },
      { name: "Sodium Benzoate & Class II", spec: "Preservative", detail: "Prevents yeast and mould growth in acidic foods — ketchups, juices, and sauces." },
    ],
  },
  {
    category: "Leavening & pH Control",
    accentColor: "#0d9488",
    borderColor: "#99f6e4",
    openBg: "#ccfbf1",
    tagColor: "#134e4a",
    tagBg: "#99f6e4",
    items: [
      { name: "Ammonium Bicarbonate", spec: "Zero Residue", detail: "Decomposes completely at high temperatures — no salty residue. Ideal for crackers and low-moisture cookies." },
      { name: "Sodium Bicarbonate", spec: "Baking Soda", detail: "Classic baking soda. Essential for aerating cakes, breads, and muffins." },
    ],
  },
  {
    category: "Texture Modifiers",
    accentColor: "#0369a1",
    borderColor: "#bae6fd",
    openBg: "#dbeafe",
    tagColor: "#0c4a6e",
    tagBg: "#bae6fd",
    items: [
      { name: "Xanthan Gum", spec: "< 0.5% Active", detail: "Even at < 0.5%, provides high viscosity and shear-thinning. Keeps salad dressings emulsified and provides structure in gluten-free baking." },
      { name: "Food Stabilisers", spec: "Blend", detail: "Blends that prevent phase separation in yogurt (whey syneresis) and pulp beverages (sedimentation)." },
    ],
  },
  {
    category: "Dairy & Nutritional",
    accentColor: "#b45309",
    borderColor: "#fde68a",
    openBg: "#fef9c3",
    tagColor: "#78350f",
    tagBg: "#fde68a",
    items: [
      { name: "Milk Powders (SMP/WMP)", spec: "Dairy Grade", detail: "Essential for confectionery and bakery — provides milk solids, fat, and protein structure." },
      { name: "Whey Powders", spec: "Protein Source", detail: "Cost-effective protein source used in biscuits and processed meats to improve browning and water retention." },
    ],
  },
];

interface CardItem {
  name: string;
  spec?: string;
  summary: string;
  points: { label?: string; detail: string }[];
}

function ProductCard({
  item,
  accentColor,
  borderColor,
  openBg,
  tagColor,
  tagBg,
}: {
  item: CardItem;
  accentColor: string;
  borderColor: string;
  openBg: string;
  tagColor: string;
  tagBg: string;
}) {
  return (
    <div
      className="rounded-2xl border overflow-hidden flex flex-col h-full"
      style={{ borderColor, background: "#ffffff", boxShadow: "0 2px 16px 0 rgba(0,0,0,0.06)" }}
    >
      <div className="px-5 pt-5 pb-4" style={{ background: openBg, borderBottom: `1.5px solid ${borderColor}` }}>
        <div className="flex items-start gap-3 flex-wrap mb-1">
          <span className="text-base font-extrabold leading-tight" style={{ color: tagColor }}>
            {item.name}
          </span>
          {item.spec && (
            <span
              className="text-xs font-bold px-2.5 py-1 rounded-full whitespace-nowrap mt-0.5"
              style={{ background: tagBg, color: tagColor }}
            >
              {item.spec}
            </span>
          )}
        </div>
        <p className="text-sm leading-relaxed mt-2" style={{ color: tagColor, opacity: 0.75 }}>
          {item.summary}
        </p>
      </div>
      <div className="px-5 pt-4 pb-5 flex-1">
        <div className="space-y-3">
          {item.points.map((p, i) => (
            <div key={i} className="flex items-start gap-3">
              <span
                className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5"
                style={{ background: openBg }}
              >
                <span className="w-2 h-2 rounded-full block" style={{ background: accentColor }} />
              </span>
              <div className="text-sm leading-relaxed text-slate-600">
                {p.label && <span className="font-bold text-slate-800">{p.label}: </span>}
                {p.detail}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function AdditiveCard({
  name,
  spec,
  detail,
  accentColor,
  borderColor,
  openBg,
  tagColor,
  tagBg,
}: {
  name: string;
  spec: string;
  detail: string;
  accentColor: string;
  borderColor: string;
  openBg: string;
  tagColor: string;
  tagBg: string;
}) {
  return (
    <div
      className="rounded-2xl border overflow-hidden"
      style={{ borderColor, background: "#ffffff", boxShadow: "0 2px 12px 0 rgba(0,0,0,0.05)" }}
    >
      <div className="px-5 pt-4 pb-3" style={{ background: openBg, borderBottom: `1.5px solid ${borderColor}` }}>
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-sm font-extrabold" style={{ color: tagColor }}>{name}</span>
          <span
            className="text-xs font-bold px-2 py-0.5 rounded-full"
            style={{ background: tagBg, color: tagColor }}
          >
            {spec}
          </span>
        </div>
      </div>
      <div className="px-5 py-4">
        <div className="flex items-start gap-3">
          <span
            className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5"
            style={{ background: openBg }}
          >
            <span className="w-2 h-2 rounded-full block" style={{ background: accentColor }} />
          </span>
          <p className="text-sm leading-relaxed text-slate-600">{detail}</p>
        </div>
      </div>
    </div>
  );
}

function SectionBanner({
  imageSrc,
  imageAlt,
  title,
  subtitle,
  tagColor,
  imageCaption,
}: {
  imageSrc: string;
  imageAlt: string;
  title: string;
  subtitle: string;
  tagColor: string;
  imageCaption: string;
}) {
  return (
    <div className="relative w-full overflow-hidden" style={{ height: "220px" }}>
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        className="object-cover object-center"
        sizes="100vw"
      />
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(to right, ${tagColor}ee 0%, ${tagColor}99 40%, ${tagColor}44 100%)`,
        }}
      />
      <div className="absolute inset-0 flex flex-col justify-center px-8 md:px-16">
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-white mb-2 drop-shadow">
          {title}
        </h2>
        <p className="text-sm md:text-base text-white/80 max-w-xl leading-relaxed">{subtitle}</p>
      </div>
      <div className="absolute bottom-4 right-6 hidden md:block">
        <span
          className="text-xs font-semibold px-3 py-1.5 rounded-full text-white/90"
          style={{ background: "rgba(255,255,255,0.15)", backdropFilter: "blur(8px)" }}
        >
          {imageCaption}
        </span>
      </div>
    </div>
  );
}

export function RichScrollSections() {
  return (
    <article>
      <section
        className="overflow-hidden"
        style={{ background: "linear-gradient(160deg, #f0fdf4 0%, #ecfdf5 100%)" }}
      >
        <SectionBanner
          imageSrc="https://images.pexels.com/photos/5765/flour-powder-white-starch.jpg"
          imageAlt="Fine white starch powder — food grade maize and tapioca starch"
          title="Native & Modified Starches"
          subtitle="The backbone of modern food processing. High-purity carbohydrates from non-GMO tubers and grains."
          tagColor="#14532d"
          imageCaption="High-purity starch — processed from non-GMO maize and cassava"
        />
        <div className="container mx-auto px-4 lg:px-12 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-5">
            {starchProducts.map((p) => (
              <ProductCard
                key={p.name}
                item={p}
                accentColor="#16a34a"
                borderColor="#bbf7d0"
                openBg="#dcfce7"
                tagColor="#14532d"
                tagBg="#bbf7d0"
              />
            ))}
          </div>
        </div>
      </section>

      <section
        className="overflow-hidden"
        style={{ background: "linear-gradient(160deg, #f0fdfa 0%, #ecfdf5 100%)" }}
      >
        <SectionBanner
          imageSrc="https://images.pexels.com/photos/1638280/pexels-photo-1638280.jpeg"
          imageAlt="Clear liquid glucose syrup — sweetener for confectionery"
          title="Sweeteners & Bulking Agents"
          subtitle="Beyond sweetness — controlling water activity, crystallisation, and texture across your product life cycle."
          tagColor="#134e4a"
          imageCaption="Liquid Glucose — crystal-clear, food-grade syrup for confectionery"
        />
        <div className="container mx-auto px-4 lg:px-12 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
            {sweeteners.map((s) => (
              <ProductCard
                key={s.name}
                item={s}
                accentColor="#0d9488"
                borderColor="#99f6e4"
                openBg="#ccfbf1"
                tagColor="#134e4a"
                tagBg="#99f6e4"
              />
            ))}
          </div>
        </div>
      </section>

      <section
        className="overflow-hidden"
        style={{ background: "linear-gradient(160deg, #f0fdf4 0%, #ffffff 100%)" }}
      >
        <SectionBanner
          imageSrc="https://images.pexels.com/photos/4792733/pexels-photo-4792733.jpeg"
          imageAlt="Food additives and preservatives for manufacturing"
          title="Functional Additives & Preservatives"
          subtitle="Our additives ensure your product survives the journey from factory to fork."
          tagColor="#14532d"
          imageCaption="Precision additives — shelf stability and food safety"
        />
        <div className="container mx-auto px-4 lg:px-12 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {additiveGroups.map((group) => (
              <div key={group.category}>
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-1 h-6 rounded-full"
                    style={{ background: group.accentColor }}
                  />
                  <h3 className="text-sm font-extrabold uppercase tracking-widest" style={{ color: group.tagColor }}>
                    {group.category}
                  </h3>
                </div>
                <div className="space-y-3">
                  {group.items.map((item) => (
                    <AdditiveCard
                      key={item.name}
                      name={item.name}
                      spec={item.spec}
                      detail={item.detail}
                      accentColor={group.accentColor}
                      borderColor={group.borderColor}
                      openBg={group.openBg}
                      tagColor={group.tagColor}
                      tagBg={group.tagBg}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
