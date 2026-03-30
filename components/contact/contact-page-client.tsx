"use client";

import { useState } from "react";
import Link from "next/link";
import { MapPin, Phone, Mail, Clock, ArrowRight, CircleCheck as CheckCircle2, Building2, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/lib/supabase";

const offices = [
  {
    city: "Coimbatore",
    label: "Head Office",
    address: "122, Thotta Salai Kilakku, Power House Road, Puttu Vikki Perur, Perur, Coimbatore – 641010, Tamil Nadu",
    phone: "+91-9842478555",
    type: "primary",
  },
  {
    city: "Salem",
    label: "Manufacturing Unit",
    address: "Salem, Tamil Nadu, India",
    phone: "+91-8610969943",
    type: "secondary",
  },
];

const productCategories = [
  "Food Grade Ingredients",
  "Paper & Industrial Solutions",
  "Textile Sizing Solutions",
  "Sustainable Packaging",
  "Bio Polymers",
  "Animal Nutrition",
  "Industrial Chemicals",
  "Petroleum & Drilling Solutions",
  "Other / General Inquiry",
];

const requestTypes = [
  { value: "quote", label: "Request a Quote" },
  { value: "sample", label: "Request a Sample" },
  { value: "tds", label: "Download TDS / Specs" },
  { value: "general", label: "General Inquiry" },
];

interface FormState {
  name: string;
  email: string;
  company_name: string;
  phone: string;
  product_category: string;
  request_type: string;
  message: string;
}

const emptyForm: FormState = {
  name: "",
  email: "",
  company_name: "",
  phone: "",
  product_category: "",
  request_type: "",
  message: "",
};

export function ContactPageClient() {
  const [form, setForm] = useState<FormState>(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const { error: dbError } = await supabase.from("leads").insert([
        {
          name: form.name,
          email: form.email,
          company_name: form.company_name || null,
          phone: form.phone || null,
          product_category: form.product_category || "General Inquiry",
          request_type:
            form.request_type === "general" ? "quote" : (form.request_type as "tds" | "sample" | "quote"),
          message: form.message || null,
        },
      ]);
      if (dbError) throw new Error(dbError.message);
      setSubmitted(true);
      setForm(emptyForm);
    } catch {
      setError("Something went wrong. Please try again or call us directly.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="bg-white">
      <section
        className="relative py-20 overflow-hidden"
        style={{
          background: "linear-gradient(160deg, #f0fdf4 0%, #dcfce7 50%, #ccfbf1 100%)",
        }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(circle, rgba(34,197,94,0.08) 1px, transparent 1px)`,
            backgroundSize: "48px 48px",
          }}
        />
        <div className="container mx-auto px-4 lg:px-12 relative">
          <nav className="flex items-center gap-2 text-sm text-green-700 mb-8" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-green-900 transition-colors">Home</Link>
            <ChevronRight className="h-3.5 w-3.5 opacity-50" />
            <span className="font-medium text-green-900">Contact</span>
          </nav>
          <div className="max-w-2xl">
            <span
              className="inline-flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border uppercase tracking-wider"
              style={{
                background: "rgba(34,197,94,0.1)",
                borderColor: "rgba(34,197,94,0.3)",
                color: "#15803d",
              }}
            >
              <Building2 className="h-3.5 w-3.5" />
              Get in Touch
            </span>
            <h1
              className="font-bold tracking-tight mb-4 leading-tight"
              style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: "#14532d" }}
            >
              Talk to Our{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #16a34a 0%, #20B2AA 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Specialists
              </span>
            </h1>
            <p className="text-base md:text-lg leading-relaxed" style={{ color: "#166534" }}>
              Whether you need a quote, a product sample, or technical documentation — our team
              responds within 24 hours on business days.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-12">
          <div className="grid lg:grid-cols-5 gap-12 max-w-6xl mx-auto">
            <div className="lg:col-span-2 space-y-8">
              {offices.map((office) => (
                <div
                  key={office.city}
                  className="rounded-2xl p-6 border"
                  style={{
                    background: office.type === "primary" ? "rgba(240,253,244,0.8)" : "#fff",
                    borderColor: office.type === "primary" ? "rgba(22,163,74,0.25)" : "rgba(0,0,0,0.08)",
                  }}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span
                      className="text-xs font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full"
                      style={{
                        background: office.type === "primary" ? "rgba(22,163,74,0.12)" : "rgba(32,178,170,0.1)",
                        color: office.type === "primary" ? "#15803d" : "#0d9488",
                      }}
                    >
                      {office.label}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-800 mb-3">{office.city}</h3>
                  <div className="space-y-2 text-sm text-slate-600">
                    <div className="flex items-start gap-2.5">
                      <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0 text-green-600" />
                      <span className="leading-relaxed">{office.address}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Phone className="h-4 w-4 flex-shrink-0 text-green-600" />
                      <a
                        href={`tel:${office.phone.replace(/-/g, "")}`}
                        className="hover:text-green-700 transition-colors font-medium"
                      >
                        {office.phone}
                      </a>
                    </div>
                  </div>
                </div>
              ))}

              <div
                className="rounded-2xl p-6 border"
                style={{ borderColor: "rgba(0,0,0,0.08)" }}
              >
                <h3 className="text-sm font-semibold text-slate-800 mb-3 uppercase tracking-wide">
                  Email & Hours
                </h3>
                <div className="space-y-2 text-sm text-slate-600">
                  <div className="flex items-center gap-2.5">
                    <Mail className="h-4 w-4 flex-shrink-0 text-teal-600" />
                    <a
                      href="mailto:welcome@creativitychemical.com"
                      className="hover:text-teal-700 transition-colors font-medium break-all"
                    >
                      welcome@creativitychemical.com
                    </a>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Clock className="h-4 w-4 flex-shrink-0 text-teal-600" />
                    <span>Mon – Sat: 9:00 AM – 6:00 PM IST</span>
                  </div>
                </div>
              </div>

              <div
                className="rounded-2xl p-6 border"
                style={{
                  background: "linear-gradient(135deg, rgba(32,178,170,0.08) 0%, rgba(22,163,74,0.06) 100%)",
                  borderColor: "rgba(32,178,170,0.2)",
                }}
              >
                <h3 className="text-sm font-bold text-slate-800 mb-2">Browse Our Products</h3>
                <p className="text-xs text-slate-600 mb-3 leading-relaxed">
                  Not sure what you need? Explore our full product catalogue first.
                </p>
                <Link
                  href="/products"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:text-teal-900 transition-colors"
                >
                  View All Products <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-3">
              <div
                className="rounded-2xl border p-8 md:p-10"
                style={{ borderColor: "rgba(0,0,0,0.08)", boxShadow: "0 4px 32px rgba(0,0,0,0.06)" }}
              >
                {submitted ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <div
                      className="w-16 h-16 rounded-full flex items-center justify-center mb-5"
                      style={{ background: "rgba(22,163,74,0.12)" }}
                    >
                      <CheckCircle2 className="h-8 w-8 text-green-600" />
                    </div>
                    <h2 className="text-2xl font-bold text-slate-800 mb-2">Message Received</h2>
                    <p className="text-slate-500 max-w-sm leading-relaxed">
                      Thank you for reaching out. Our team will get back to you within one business day.
                    </p>
                    <Button
                      className="mt-8"
                      onClick={() => setSubmitted(false)}
                      style={{
                        background: "linear-gradient(135deg, #16a34a 0%, #0d9488 100%)",
                        border: "none",
                        color: "#fff",
                      }}
                    >
                      Send Another Message
                    </Button>
                  </div>
                ) : (
                  <>
                    <h2 className="text-xl font-bold text-slate-800 mb-6">Send Us a Message</h2>
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="grid sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1.5" htmlFor="name">
                            Full Name <span className="text-red-500">*</span>
                          </label>
                          <input
                            id="name"
                            name="name"
                            type="text"
                            required
                            value={form.name}
                            onChange={handleChange}
                            placeholder="Your name"
                            className="w-full rounded-lg border px-4 py-2.5 text-sm text-slate-800 placeholder-slate-400 outline-none focus:ring-2 transition-all"
                            style={{
                              borderColor: "rgba(0,0,0,0.15)",
                              background: "#fafafa",
                            }}
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1.5" htmlFor="email">
                            Email Address <span className="text-red-500">*</span>
                          </label>
                          <input
                            id="email"
                            name="email"
                            type="email"
                            required
                            value={form.email}
                            onChange={handleChange}
                            placeholder="you@company.com"
                            className="w-full rounded-lg border px-4 py-2.5 text-sm text-slate-800 placeholder-slate-400 outline-none focus:ring-2 transition-all"
                            style={{
                              borderColor: "rgba(0,0,0,0.15)",
                              background: "#fafafa",
                            }}
                          />
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1.5" htmlFor="company_name">
                            Company Name
                          </label>
                          <input
                            id="company_name"
                            name="company_name"
                            type="text"
                            value={form.company_name}
                            onChange={handleChange}
                            placeholder="Your company"
                            className="w-full rounded-lg border px-4 py-2.5 text-sm text-slate-800 placeholder-slate-400 outline-none focus:ring-2 transition-all"
                            style={{
                              borderColor: "rgba(0,0,0,0.15)",
                              background: "#fafafa",
                            }}
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1.5" htmlFor="phone">
                            Phone Number
                          </label>
                          <input
                            id="phone"
                            name="phone"
                            type="tel"
                            value={form.phone}
                            onChange={handleChange}
                            placeholder="+91 XXXXX XXXXX"
                            className="w-full rounded-lg border px-4 py-2.5 text-sm text-slate-800 placeholder-slate-400 outline-none focus:ring-2 transition-all"
                            style={{
                              borderColor: "rgba(0,0,0,0.15)",
                              background: "#fafafa",
                            }}
                          />
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1.5" htmlFor="product_category">
                            Product Category
                          </label>
                          <select
                            id="product_category"
                            name="product_category"
                            value={form.product_category}
                            onChange={handleChange}
                            className="w-full rounded-lg border px-4 py-2.5 text-sm text-slate-800 outline-none focus:ring-2 transition-all appearance-none"
                            style={{
                              borderColor: "rgba(0,0,0,0.15)",
                              background: "#fafafa",
                            }}
                          >
                            <option value="">Select a category</option>
                            {productCategories.map((c) => (
                              <option key={c} value={c}>{c}</option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1.5" htmlFor="request_type">
                            Request Type
                          </label>
                          <select
                            id="request_type"
                            name="request_type"
                            value={form.request_type}
                            onChange={handleChange}
                            className="w-full rounded-lg border px-4 py-2.5 text-sm text-slate-800 outline-none focus:ring-2 transition-all appearance-none"
                            style={{
                              borderColor: "rgba(0,0,0,0.15)",
                              background: "#fafafa",
                            }}
                          >
                            <option value="">Select type</option>
                            {requestTypes.map((r) => (
                              <option key={r.value} value={r.value}>{r.label}</option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1.5" htmlFor="message">
                          Message
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          rows={4}
                          value={form.message}
                          onChange={handleChange}
                          placeholder="Tell us about your requirements, volumes, or any specific questions..."
                          className="w-full rounded-lg border px-4 py-2.5 text-sm text-slate-800 placeholder-slate-400 outline-none focus:ring-2 transition-all resize-none"
                          style={{
                            borderColor: "rgba(0,0,0,0.15)",
                            background: "#fafafa",
                          }}
                        />
                      </div>

                      {error && (
                        <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-2.5">
                          {error}
                        </p>
                      )}

                      <Button
                        type="submit"
                        disabled={submitting}
                        className="w-full py-3 text-base font-semibold rounded-xl transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
                        style={{
                          background: "linear-gradient(135deg, #16a34a 0%, #0d9488 100%)",
                          border: "none",
                          color: "#fff",
                          boxShadow: "0 4px 20px rgba(22,163,74,0.3)",
                        }}
                      >
                        {submitting ? "Sending..." : "Send Message"}
                        {!submitting && <ArrowRight className="ml-2 h-4 w-4 inline" />}
                      </Button>

                      <p className="text-xs text-slate-400 text-center">
                        By submitting this form, you agree to be contacted by our team. We respect your privacy.
                      </p>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
