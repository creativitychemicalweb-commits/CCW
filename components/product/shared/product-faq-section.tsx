interface FAQ {
  question: string;
  answer: string;
}

export function ProductFAQSection({ faqs, accentColor = "#0d9488", tagColor = "#134e4a" }: { faqs: FAQ[]; accentColor?: string; tagColor?: string }) {
  return (
    <section
      className="py-20"
      style={{ background: "linear-gradient(160deg, #f0fdf4 0%, #f0fdfa 100%)" }}
    >
      <div className="container mx-auto px-4 lg:px-12">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span
            className="inline-block text-xs font-bold uppercase tracking-widest mb-3 px-3 py-1.5 rounded-full"
            style={{ background: `${accentColor}18`, color: accentColor }}
          >
            FAQ
          </span>
          <h2
            className="text-3xl md:text-4xl font-extrabold mb-4"
            style={{ color: tagColor }}
          >
            Frequently Asked Questions
          </h2>
          <p className="text-slate-500 text-base leading-relaxed">
            Answers to the questions our clients ask most.
          </p>
        </div>

        <div className="columns-1 md:columns-2 gap-6 max-w-5xl mx-auto">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="break-inside-avoid mb-6 rounded-2xl border bg-white p-6"
              style={{
                borderColor: `${accentColor}25`,
                boxShadow: `0 2px 16px ${accentColor}10`,
              }}
            >
              <div className="flex items-start gap-3 mb-3">
                <span
                  className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-extrabold flex-shrink-0 mt-0.5"
                  style={{ background: `${accentColor}18`, color: accentColor }}
                >
                  Q
                </span>
                <h3 className="text-sm font-bold text-slate-800 leading-snug">{faq.question}</h3>
              </div>
              <div className="flex items-start gap-3">
                <span
                  className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-extrabold flex-shrink-0"
                  style={{ background: "rgba(22,163,74,0.1)", color: "#16a34a" }}
                >
                  A
                </span>
                <p className="text-sm text-slate-600 leading-relaxed">{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
