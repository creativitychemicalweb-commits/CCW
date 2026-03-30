import { GraduationCap, Briefcase, Lightbulb, Users } from "lucide-react";

const traits = [
  {
    icon: GraduationCap,
    title: "MSc in Chemistry",
    desc: "Deep academic grounding in chemical behavior, formulation science, and industrial applications.",
    color: "#0d9488",
    bg: "#ccfbf1",
    border: "#99f6e4",
  },
  {
    icon: Briefcase,
    title: "10+ Years Industry Experience",
    desc: "Hands-on expertise gathered across premier manufacturing sectors throughout India.",
    color: "#16a34a",
    bg: "#dcfce7",
    border: "#bbf7d0",
  },
  {
    icon: Lightbulb,
    title: "Process Optimization Focus",
    desc: "Continuously refining formulations and manufacturing processes for higher purity and consistency.",
    color: "#0d9488",
    bg: "#ccfbf1",
    border: "#99f6e4",
  },
  {
    icon: Users,
    title: "Consultative Relationships",
    desc: "Building long-term partnerships by understanding each client's unique manufacturing challenges.",
    color: "#16a34a",
    bg: "#dcfce7",
    border: "#bbf7d0",
  },
];

export function AboutLeadership() {
  return (
    <section
      className="py-20 md:py-24"
      style={{ background: "linear-gradient(180deg, #f0fdf4 0%, #ffffff 100%)" }}
    >
      <div className="container mx-auto px-6 lg:px-12 max-w-6xl">

        <div className="text-center mb-14">
          <span
            className="inline-block font-semibold text-xs uppercase tracking-widest mb-3"
            style={{ color: "#0d9488" }}
          >
            Leadership
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-deep-blue mb-3">
            Expertise Engineered Through Experience
          </h2>
          <p className="text-charcoal-gray max-w-xl mx-auto text-base">
            Guided by technical vision, driven by real-world industry knowledge.
          </p>
        </div>

        {/* ── Founder card + bio text, side by side ── */}
        <div className="grid lg:grid-cols-5 gap-8 items-start mb-10">

          <div
            className="lg:col-span-2 rounded-2xl overflow-hidden shadow-md"
            style={{ border: "1.5px solid #99f6e4" }}
          >
            <div
              className="px-8 pt-10 pb-8 flex flex-col items-center text-center"
              style={{ background: "linear-gradient(160deg, #f0fdf4 0%, #ccfbf1 100%)" }}
            >
              <div
                className="w-24 h-24 rounded-full flex items-center justify-center mb-5 text-4xl font-extrabold shadow-md"
                style={{
                  background: "linear-gradient(135deg, #0d9488 0%, #16a34a 100%)",
                  color: "#fff",
                }}
              >
                A
              </div>
              <h3 className="text-xl font-extrabold text-deep-blue mb-0.5">Arunkumar S.</h3>
              <p
                className="text-xs font-bold uppercase tracking-widest mb-4"
                style={{ color: "#0d9488" }}
              >
                Founder &amp; Managing Director
              </p>
              <div
                className="w-10 h-0.5 rounded-full mb-5"
                style={{ background: "rgba(13,148,136,0.35)" }}
              />
              <p className="text-sm font-semibold text-charcoal-gray">
                MSc Chemistry &nbsp;·&nbsp; 10+ Years Industry Experience
              </p>
            </div>

            <div
              className="px-7 py-6"
              style={{
                background: "#ffffff",
                borderTop: "1px solid #e0f2fe",
              }}
            >
              <p className="text-sm text-charcoal-gray leading-relaxed italic text-center">
                "We don't just supply commodities — we provide expertly engineered solutions
                that solve real manufacturing problems."
              </p>
              <p
                className="text-xs font-bold text-center mt-3"
                style={{ color: "#0d9488" }}
              >
                — Arunkumar S., Founder
              </p>
            </div>
          </div>

          <div className="lg:col-span-3 flex flex-col justify-center gap-5">
            <p className="text-base md:text-lg leading-relaxed text-charcoal-gray">
              Creativity Chemical Solution is guided by the technical vision of our founder,
              Arunkumar S. Holding an MSc in Chemistry, Arunkumar brings over a decade of
              rich, hands-on industry experience gathered across premier manufacturing sectors
              in India. This deep academic and practical understanding of chemical behavior
              ensures that our company doesn't just supply commodities — we provide expertly
              engineered solutions.
            </p>
            <p className="text-base md:text-lg leading-relaxed text-charcoal-gray">
              Under his leadership, our focus remains firmly on product integrity, process
              optimization, and building long-term, consultative relationships with our clients
              — from startups scaling their first production line to established conglomerates
              optimizing their supply chains.
            </p>
          </div>

        </div>

        {/* ── Full-width horizontal 4-card trait strip ── */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {traits.map((t) => {
            const Icon = t.icon;
            return (
              <div
                key={t.title}
                className="rounded-2xl p-6 flex flex-col gap-3 hover:-translate-y-0.5 transition-transform duration-200"
                style={{
                  background: t.bg,
                  border: `1.5px solid ${t.border}`,
                }}
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: "#ffffff" }}
                >
                  <Icon className="h-5 w-5" style={{ color: t.color }} />
                </div>
                <div>
                  <div className="font-bold text-deep-blue text-sm mb-1.5 leading-snug">{t.title}</div>
                  <p className="text-xs text-charcoal-gray leading-relaxed">{t.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
