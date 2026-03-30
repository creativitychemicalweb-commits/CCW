'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronRight, BookOpen, ArrowRight, CalendarDays, Loader as Loader2, ArrowUpRight } from 'lucide-react';
import { createClient } from '@supabase/supabase-js';
import { stripHtml } from '@/lib/blog';

interface PostSummary {
  id: string;
  title: string;
  slug: string;
  cover_image: string;
  excerpt: string;
  content: string;
  created_at: string;
}

export default function BlogPage() {
  const [posts, setPosts] = useState<PostSummary[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPosts() {
      const supabase = createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      );
      const { data } = await supabase
        .from('blogs')
        .select('id, title, slug, cover_image, excerpt, content, created_at')
        .eq('published', true)
        .order('created_at', { ascending: false });
      setPosts(data ?? []);
      setLoading(false);
    }
    fetchPosts();
  }, []);

  return (
    <main className="bg-white">
      {/* HERO */}
      <section className="relative overflow-hidden" style={{ background: 'linear-gradient(160deg, #f0fdf4 0%, #dcfce7 55%, #ccfbf1 100%)' }}>

        {/* Decorative circles */}
        <div className="absolute -top-24 -right-24 w-[500px] h-[500px] rounded-full opacity-20" style={{ background: 'radial-gradient(circle, #6ee7b7, transparent 70%)' }} />
        <div className="absolute bottom-0 -left-20 w-[400px] h-[400px] rounded-full opacity-15" style={{ background: 'radial-gradient(circle, #a7f3d0, transparent 70%)' }} />

        {/* Subtle dot pattern */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(16,185,129,0.12) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />

        <div className="container mx-auto px-4 lg:px-12 relative">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm pt-8 mb-10 text-emerald-700" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-emerald-900 transition-colors">Home</Link>
            <ChevronRight className="h-3.5 w-3.5 opacity-50" />
            <span className="font-medium text-emerald-900">Blog</span>
          </nav>

          {/* Centered headline block */}
          <div className="max-w-3xl mx-auto text-center pb-12">
            <span
              className="inline-flex items-center gap-2 text-xs font-bold px-4 py-2 rounded-full mb-6 uppercase tracking-widest border"
              style={{
                background: 'rgba(16,185,129,0.12)',
                borderColor: 'rgba(16,185,129,0.35)',
                color: '#065f46',
              }}
            >
              <BookOpen className="h-3.5 w-3.5" />
              Industry Insights
            </span>

            <h1
              className="font-bold tracking-tight leading-tight mb-5"
              style={{ fontSize: 'clamp(2.4rem, 5vw, 3.75rem)', color: '#14532d' }}
            >
              Decoding the Chemistry of{' '}
              <span style={{ color: '#059669' }}>Modern Manufacturing.</span>
            </h1>

            <p className="text-lg leading-relaxed mb-5 mx-auto" style={{ color: '#166534', maxWidth: '42rem' }}>
              Explore high-performance formulations, sustainability trends, and technical breakthroughs driving global industries forward.
            </p>

          </div>
        </div>
      </section>

      {/* ARTICLES */}
      <section className="py-16 lg:py-24 bg-slate-50">
        <div className="container mx-auto px-4 lg:px-12">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center justify-between mb-10">
              <div>
                <h2 className="text-2xl font-bold text-slate-800">Latest Articles</h2>
                <p className="text-sm text-slate-500 mt-1">Technical guides, trends &amp; application notes</p>
              </div>
              {posts.length > 0 && (
                <span className="text-sm text-slate-400">{posts.length} articles</span>
              )}
            </div>

            {loading ? (
              <div className="flex items-center justify-center py-24 gap-2 text-slate-400">
                <Loader2 className="h-6 w-6 animate-spin" />
                <span className="text-sm">Loading articles…</span>
              </div>
            ) : posts.length === 0 ? (
              <div className="text-center py-24">
                <BookOpen className="h-12 w-12 text-slate-300 mx-auto mb-4" />
                <h2 className="text-xl font-bold text-slate-700 mb-2">No posts yet</h2>
                <p className="text-slate-500 text-sm">Check back soon for industry insights and technical guides.</p>
              </div>
            ) : (
              <>
                {/* Featured first post */}
                {posts[0] && (
                  <Link href={`/blog/${posts[0].slug}`} className="group block mb-8">
                    <article
                      className="relative grid md:grid-cols-5 overflow-hidden rounded-2xl bg-white border hover:shadow-2xl transition-all duration-400"
                      style={{ borderColor: 'rgba(0,0,0,0.08)' }}
                    >
                      <div className="md:col-span-3 relative" style={{ minHeight: '300px' }}>
                        {posts[0].cover_image ? (
                          <Image
                            src={posts[0].cover_image}
                            alt={posts[0].title}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-600"
                            unoptimized
                          />
                        ) : (
                          <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, #064e3b, #059669)' }} />
                        )}
                        <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, transparent 60%, rgba(255,255,255,0.05))' }} />
                        <span className="absolute top-4 left-4 text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider text-white" style={{ background: 'rgba(6,78,59,0.85)', backdropFilter: 'blur(4px)' }}>
                          Featured
                        </span>
                      </div>
                      <div className="md:col-span-2 p-8 flex flex-col justify-center">
                        <div className="flex items-center gap-2 mb-4">
                          <CalendarDays className="h-3.5 w-3.5 text-slate-400" />
                          <span className="text-xs text-slate-400">
                            {new Date(posts[0].created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
                          </span>
                        </div>
                        <h2 className="text-xl font-bold text-slate-800 leading-snug mb-3 group-hover:text-emerald-700 transition-colors">
                          {posts[0].title}
                        </h2>
                        <p className="text-sm text-slate-500 leading-relaxed mb-6 line-clamp-3">
                          {posts[0].excerpt || stripHtml(posts[0].content).slice(0, 160)}
                        </p>
                        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 group-hover:gap-3 transition-all">
                          Read Full Article <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </div>
                    </article>
                  </Link>
                )}

                {/* Remaining posts grid */}
                {posts.length > 1 && (
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {posts.slice(1).map((post) => {
                      const excerpt = post.excerpt || stripHtml(post.content).slice(0, 140);
                      const date = new Date(post.created_at).toLocaleDateString('en-IN', {
                        day: 'numeric', month: 'long', year: 'numeric',
                      });
                      return (
                        <Link key={post.id} href={`/blog/${post.slug}`} className="group block">
                          <article
                            className="bg-white rounded-2xl border overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col h-full"
                            style={{ borderColor: 'rgba(0,0,0,0.08)' }}
                          >
                            <div className="relative w-full overflow-hidden bg-slate-100" style={{ aspectRatio: '16/9' }}>
                              {post.cover_image ? (
                                <Image
                                  src={post.cover_image}
                                  alt={post.title}
                                  fill
                                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                                  unoptimized
                                />
                              ) : (
                                <div
                                  className="absolute inset-0 flex items-center justify-center"
                                  style={{ background: 'linear-gradient(135deg, #064e3b, #059669)' }}
                                >
                                  <BookOpen className="h-10 w-10 text-emerald-300 opacity-60" />
                                </div>
                              )}
                            </div>

                            <div className="p-6 flex flex-col flex-1">
                              <div className="flex items-center gap-2 mb-3">
                                <CalendarDays className="h-3.5 w-3.5 text-slate-400" />
                                <span className="text-xs text-slate-400">{date}</span>
                              </div>
                              <h2 className="text-base font-bold text-slate-800 leading-snug mb-3 flex-1 group-hover:text-emerald-700 transition-colors">
                                {post.title}
                              </h2>
                              {excerpt && (
                                <p className="text-sm text-slate-500 leading-relaxed mb-5 line-clamp-3">
                                  {excerpt}
                                </p>
                              )}
                              <span
                                className="inline-flex items-center gap-1.5 text-sm font-semibold transition-all duration-200 group-hover:gap-2.5"
                                style={{ color: '#059669' }}
                              >
                                Read Article <ArrowRight className="h-3.5 w-3.5" />
                              </span>
                            </div>
                          </article>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </>
            )}

            {/* CTA */}
            <div
              className="mt-16 rounded-2xl p-10 text-center"
              style={{ background: 'linear-gradient(145deg, #064e3b 0%, #065f46 60%, #047857 100%)' }}
            >
              <span className="inline-block text-xs font-bold tracking-widest uppercase text-emerald-400 mb-3">Get Expert Help</span>
              <h3 className="text-2xl font-extrabold text-white mb-3">
                Require a Custom Technical Guide?
              </h3>
              <p className="text-emerald-200 max-w-xl mx-auto mb-7 text-sm leading-relaxed">
                Our R&amp;D technologists provide tailored formulation guidance, product data sheets, and application support for your specific manufacturing challenges.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-bold text-emerald-900 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
                style={{ background: '#6ee7b7' }}
              >
                Request Technical Consultation <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
