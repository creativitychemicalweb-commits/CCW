import Image from "next/image";

export interface AccordionItemData {
  name: string;
  spec?: string;
  summary: string;
  points: { label?: string; detail: string }[];
}

export interface AccordionSectionData {
  sectionLabel: string;
  title: string;
  subtitle: string;
  imageSrc: string;
  imageAlt: string;
  imageCaption: string;
  items: AccordionItemData[];
  imageRight?: boolean;
  bgFrom?: string;
  bgTo?: string;
  accentColor?: string;
  borderColor?: string;
  openBg?: string;
  closedBg?: string;
  hoverBg?: string;
  tagColor?: string;
  tagBg?: string;
}

function ContentCard({
  item,
  accentColor,
  borderColor,
  openBg,
  tagColor,
  tagBg,
}: {
  item: AccordionItemData;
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
      <div
        className="px-5 pt-5 pb-4"
        style={{ background: openBg, borderBottom: `1.5px solid ${borderColor}` }}
      >
        <div className="flex items-start gap-3 flex-wrap mb-1">
          <span className="text-base font-extrabold leading-tight" style={{ color: tagColor }}>
            {item.name}
          </span>
          {item.spec && (
            <span
              className="text-xs font-bold px-2.5 py-1 rounded-full whitespace-nowrap mt-0.5"
              style={{ background: tagBg, color: tagColor, opacity: 0.9 }}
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
                <span
                  className="w-2 h-2 rounded-full block"
                  style={{ background: accentColor }}
                />
              </span>
              <div className="text-sm leading-relaxed text-slate-600">
                {p.label && (
                  <span className="font-bold text-slate-800">{p.label}: </span>
                )}
                {p.detail}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ProductAccordionSection({ section }: { section: AccordionSectionData }) {
  const {
    title,
    subtitle,
    imageSrc,
    imageAlt,
    imageCaption,
    items,
    bgFrom = "#f0fdf4",
    bgTo = "#ecfdf5",
    accentColor = "#16a34a",
    borderColor = "#bbf7d0",
    openBg = "#dcfce7",
    tagColor = "#14532d",
    tagBg = "#bbf7d0",
  } = section;

  const colClass =
    items.length === 1
      ? "grid-cols-1 max-w-xl mx-auto"
      : items.length === 2
      ? "grid-cols-1 sm:grid-cols-2"
      : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";

  return (
    <section
      className="overflow-hidden"
      style={{ background: `linear-gradient(160deg, ${bgFrom} 0%, ${bgTo} 100%)` }}
    >
      <div
        className="relative w-full overflow-hidden"
        style={{ height: "220px" }}
      >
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
          <p className="text-sm md:text-base text-white/80 max-w-xl leading-relaxed">
            {subtitle}
          </p>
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

      <div className="container mx-auto px-4 lg:px-12 py-12">
        <div className={`grid ${colClass} gap-5`}>
          {items.map((item) => (
            <ContentCard
              key={item.name}
              item={item}
              accentColor={accentColor}
              borderColor={borderColor}
              openBg={openBg}
              tagColor={tagColor}
              tagBg={tagBg}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
