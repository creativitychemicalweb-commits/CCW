'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { createClient } from '@supabase/supabase-js';
import { ChevronRight, CalendarDays, ArrowLeft, Loader2, AlertTriangle } from 'lucide-react';
import { BlogPost } from '@/lib/blog';

function getSupabase() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}

export function BlogPostClient({ slug }: { slug: string }) {
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);
  const [isNotFound, setIsNotFound] = useState(false);

  useEffect(() => {
    if (!slug) return;
    async function load() {
      const supabase = getSupabase();
      const { data } = await supabase
        .from('blogs')
        .select('*')
        .eq('slug', slug)
        .eq('published', true)
        .maybeSingle();
      if (!data) {
        setIsNotFound(true);
      } else {
        setPost(data as BlogPost);
        document.title = `${(data as BlogPost).title} | Creativity Chemical Solution`;
      }
      setLoading(false);
    }
    load();
  }, [slug]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen gap-2 text-slate-400">
        <Loader2 className="h-6 w-6 animate-spin" />
        <span className="text-sm">Loading article…</span>
      </div>
    );
  }

  if (isNotFound || !post) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen gap-4 text-slate-400">
        <AlertTriangle className="h-10 w-10 text-amber-400" />
        <h1 className="text-xl font-bold text-slate-700">Article not found</h1>
        <Link href="/blog" className="text-sm text-teal-600 hover:underline">
          Back to Blog
        </Link>
      </div>
    );
  }

  const date = new Date(post.created_at).toLocaleDateString('en-IN', {
    day: 'numeric', month: 'long', year: 'numeric',
  });

  return (
    <main className="bg-white min-h-screen">
      {post.cover_image && (
        <div className="relative w-full overflow-hidden" style={{ height: 'clamp(220px, 40vw, 480px)' }}>
          <Image
            src={post.cover_image}
            alt={post.title}
            fill
            className="object-cover"
            priority
            unoptimized
          />
          <div
            className="absolute inset-0"
            style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.6) 100%)' }}
          />
          <div className="absolute bottom-0 left-0 right-0 px-6 pb-8 max-w-4xl mx-auto w-full">
            <nav className="flex items-center gap-2 text-sm text-white/70 mb-4" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <ChevronRight className="h-3.5 w-3.5 opacity-50" />
              <Link href="/blog" className="hover:text-white transition-colors">Blog</Link>
              <ChevronRight className="h-3.5 w-3.5 opacity-50" />
              <span className="text-white/90 truncate max-w-xs">{post.title}</span>
            </nav>
            <h1
              className="font-extrabold text-white leading-tight"
              style={{ fontSize: 'clamp(1.5rem, 3.5vw, 2.5rem)', textShadow: '0 2px 12px rgba(0,0,0,0.3)' }}
            >
              {post.title}
            </h1>
            <div className="flex items-center gap-2 mt-3 text-white/70 text-sm">
              <CalendarDays className="h-3.5 w-3.5" />
              <span>{date}</span>
            </div>
          </div>
        </div>
      )}

      <div className="container mx-auto px-4 lg:px-12 py-12">
        <div className="max-w-3xl mx-auto">
          {!post.cover_image && (
            <>
              <nav className="flex items-center gap-2 text-sm text-slate-500 mb-6" aria-label="Breadcrumb">
                <Link href="/" className="hover:text-slate-700 transition-colors">Home</Link>
                <ChevronRight className="h-3.5 w-3.5 opacity-50" />
                <Link href="/blog" className="hover:text-slate-700 transition-colors">Blog</Link>
                <ChevronRight className="h-3.5 w-3.5 opacity-50" />
                <span className="text-slate-700 truncate max-w-xs">{post.title}</span>
              </nav>
              <div className="flex items-center gap-2 text-slate-400 text-sm mb-4">
                <CalendarDays className="h-3.5 w-3.5" />
                <span>{date}</span>
              </div>
              <h1
                className="font-extrabold text-slate-900 leading-tight mb-8"
                style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.75rem)' }}
              >
                {post.title}
              </h1>
            </>
          )}

          {post.cover_image && <div className="mt-2 mb-10" />}

          <article
            className="prose prose-slate max-w-none prose-headings:text-slate-800 prose-headings:font-bold prose-a:text-teal-600 prose-a:no-underline hover:prose-a:underline prose-img:rounded-xl prose-img:shadow-md prose-code:text-teal-700 prose-code:bg-teal-50 prose-code:px-1 prose-code:rounded"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          <div
            className="mt-12 pt-8 border-t flex items-center justify-between"
            style={{ borderColor: 'rgba(0,0,0,0.07)' }}
          >
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-semibold transition-colors hover:text-teal-600"
              style={{ color: '#0d9488' }}
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Blog
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90"
              style={{ background: 'linear-gradient(135deg, #0d9488 0%, #20B2AA 100%)' }}
            >
              Talk to a Specialist
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
