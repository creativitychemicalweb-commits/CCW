'use client';

import { useCallback, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { getBlogClient, generateSlug, stripHtml, BlogPost } from '@/lib/blog';
import { TiptapEditor } from '@/components/admin/tiptap-editor';
import {
  ArrowLeft,
  Upload,
  Loader2,
  CheckCircle,
  AlertTriangle,
  X,
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { Suspense } from 'react';

function EditorForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const editId = searchParams.get('id');

  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [slugEdited, setSlugEdited] = useState(false);
  const [content, setContent] = useState('');
  const [coverImage, setCoverImage] = useState('');
  const [coverPreview, setCoverPreview] = useState('');
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saved' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [loadingPost, setLoadingPost] = useState(!!editId);

  useEffect(() => {
    if (!editId) return;
    async function load() {
      const supabase = getBlogClient();
      const { data, error } = await supabase
        .from('blogs')
        .select('*')
        .eq('id', editId)
        .maybeSingle();
      if (!error && data) {
        const post = data as BlogPost;
        setTitle(post.title);
        setSlug(post.slug);
        setSlugEdited(true);
        setContent(post.content);
        setCoverImage(post.cover_image);
        setCoverPreview(post.cover_image);
      }
      setLoadingPost(false);
    }
    load();
  }, [editId]);

  useEffect(() => {
    if (!slugEdited && title) {
      setSlug(generateSlug(title));
    }
  }, [title, slugEdited]);

  async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setErrorMsg('');

    const supabase = getBlogClient();
    const ext = file.name.split('.').pop();
    const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;

    const { error } = await supabase.storage
      .from('blog-images')
      .upload(fileName, file, { cacheControl: '3600', upsert: false });

    if (error) {
      setErrorMsg(`Image upload failed: ${error.message}`);
      setUploading(false);
      return;
    }

    const { data: urlData } = supabase.storage
      .from('blog-images')
      .getPublicUrl(fileName);

    setCoverImage(urlData.publicUrl);
    setCoverPreview(urlData.publicUrl);
    setUploading(false);
  }

  const handleSave = useCallback(async (publish: boolean) => {
    if (!title.trim()) { setErrorMsg('Title is required.'); return; }
    if (!slug.trim()) { setErrorMsg('Slug is required.'); return; }

    setSaving(true);
    setSaveStatus('idle');
    setErrorMsg('');

    const supabase = getBlogClient();
    const excerpt = stripHtml(content).slice(0, 200);

    const payload = {
      title: title.trim(),
      slug: slug.trim(),
      content,
      cover_image: coverImage,
      excerpt,
      published: publish,
      updated_at: new Date().toISOString(),
    };

    let error;
    if (editId) {
      ({ error } = await supabase.from('blogs').update(payload).eq('id', editId));
    } else {
      ({ error } = await supabase.from('blogs').insert([payload]));
    }

    if (error) {
      setErrorMsg(error.message);
      setSaveStatus('error');
    } else {
      setSaveStatus('saved');
      setTimeout(() => router.push('/admin/dashboard'), 1000);
    }
    setSaving(false);
  }, [title, slug, content, coverImage, editId, router]);

  if (loadingPost) {
    return (
      <div className="flex items-center justify-center min-h-screen gap-2 text-slate-400">
        <Loader2 className="h-5 w-5 animate-spin" />
        <span className="text-sm">Loading post…</span>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="flex items-center gap-4 mb-8">
        <Link
          href="/admin/dashboard"
          className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-700 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Dashboard
        </Link>
        <span className="text-slate-300">/</span>
        <h1 className="text-xl font-bold text-slate-800">
          {editId ? 'Edit Post' : 'New Post'}
        </h1>
      </div>

      {errorMsg && (
        <div
          className="flex items-center gap-3 px-4 py-3 rounded-xl mb-6 text-sm border"
          style={{ background: 'rgba(239,68,68,0.05)', borderColor: 'rgba(239,68,68,0.2)', color: '#dc2626' }}
        >
          <AlertTriangle className="h-4 w-4 shrink-0" />
          {errorMsg}
        </div>
      )}

      {saveStatus === 'saved' && (
        <div
          className="flex items-center gap-3 px-4 py-3 rounded-xl mb-6 text-sm border"
          style={{ background: 'rgba(22,163,74,0.05)', borderColor: 'rgba(22,163,74,0.2)', color: '#16a34a' }}
        >
          <CheckCircle className="h-4 w-4 shrink-0" />
          Post saved! Redirecting…
        </div>
      )}

      <div className="space-y-6">
        <div className="bg-white rounded-2xl border p-6 space-y-5" style={{ borderColor: 'rgba(0,0,0,0.07)' }}>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter post title…"
              className="w-full px-4 py-2.5 rounded-xl border text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-all"
              style={{ borderColor: 'rgba(32,178,170,0.3)' }}
              onFocus={(e) => (e.currentTarget.style.borderColor = '#20B2AA')}
              onBlur={(e) => (e.currentTarget.style.borderColor = 'rgba(32,178,170,0.3)')}
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              Slug
              <span className="ml-2 text-xs font-normal text-slate-400">(auto-generated, editable)</span>
            </label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={slug}
                onChange={(e) => { setSlug(e.target.value); setSlugEdited(true); }}
                placeholder="post-url-slug"
                className="flex-1 px-4 py-2.5 rounded-xl border text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-all font-mono"
                style={{ borderColor: 'rgba(32,178,170,0.3)' }}
                onFocus={(e) => (e.currentTarget.style.borderColor = '#20B2AA')}
                onBlur={(e) => (e.currentTarget.style.borderColor = 'rgba(32,178,170,0.3)')}
              />
              <button
                type="button"
                onClick={() => { setSlug(generateSlug(title)); setSlugEdited(false); }}
                className="px-4 py-2.5 rounded-xl text-xs font-semibold transition-all hover:opacity-80"
                style={{ background: '#e0f2fe', color: '#0369a1' }}
              >
                Reset
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border p-6" style={{ borderColor: 'rgba(0,0,0,0.07)' }}>
          <label className="block text-sm font-semibold text-slate-700 mb-3">Cover Image</label>
          <div className="flex items-start gap-4">
            <label
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold cursor-pointer transition-all hover:opacity-80"
              style={{ background: '#ccfbf1', color: '#0d9488' }}
            >
              {uploading
                ? <><Loader2 className="h-4 w-4 animate-spin" />Uploading…</>
                : <><Upload className="h-4 w-4" />Upload Image</>}
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleImageUpload}
                disabled={uploading}
              />
            </label>
            {coverImage && (
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-500 font-mono truncate max-w-xs">{coverImage}</span>
                <button
                  type="button"
                  onClick={() => { setCoverImage(''); setCoverPreview(''); }}
                  className="text-slate-400 hover:text-red-500 transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
          {coverPreview && (
            <div className="mt-4 relative w-full rounded-xl overflow-hidden" style={{ aspectRatio: '16/5' }}>
              <Image
                src={coverPreview}
                alt="Cover preview"
                fill
                className="object-cover"
                unoptimized
              />
            </div>
          )}
        </div>

        <div className="bg-white rounded-2xl border p-6" style={{ borderColor: 'rgba(0,0,0,0.07)' }}>
          <label className="block text-sm font-semibold text-slate-700 mb-3">Content</label>
          <TiptapEditor content={content} onChange={setContent} />
        </div>

        <div className="flex items-center justify-end gap-3 pb-4">
          <button
            type="button"
            onClick={() => handleSave(false)}
            disabled={saving}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold border transition-all hover:opacity-80 disabled:opacity-50"
            style={{ borderColor: 'rgba(32,178,170,0.4)', color: '#0d9488', background: '#f0fdf4' }}
          >
            {saving && <Loader2 className="h-4 w-4 animate-spin" />}
            Save as Draft
          </button>
          <button
            type="button"
            onClick={() => handleSave(true)}
            disabled={saving}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90 disabled:opacity-50"
            style={{ background: 'linear-gradient(135deg, #0d9488 0%, #20B2AA 100%)' }}
          >
            {saving && <Loader2 className="h-4 w-4 animate-spin" />}
            Publish
          </button>
        </div>
      </div>
    </div>
  );
}

export default function AdminEditorPage() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center min-h-screen gap-2 text-slate-400">
        <Loader2 className="h-5 w-5 animate-spin" />
      </div>
    }>
      <EditorForm />
    </Suspense>
  );
}
