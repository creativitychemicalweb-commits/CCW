'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getBlogClient, BlogPost, stripHtml } from '@/lib/blog';
import {
  FilePlus,
  Pencil,
  Trash2,
  CheckCircle,
  Circle,
  Loader2,
  AlertTriangle,
  BookOpen,
} from 'lucide-react';

export default function AdminDashboardPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [error, setError] = useState('');

  async function fetchPosts() {
    const supabase = getBlogClient();
    const { data, error } = await supabase
      .from('blogs')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      setError(error.message);
    } else {
      setPosts(data ?? []);
    }
    setLoading(false);
  }

  useEffect(() => { fetchPosts(); }, []);

  async function handleDelete(id: string) {
    if (!confirm('Delete this post? This cannot be undone.')) return;
    setDeletingId(id);
    const supabase = getBlogClient();
    const { error } = await supabase.from('blogs').delete().eq('id', id);
    if (error) {
      setError(error.message);
    } else {
      setPosts((prev) => prev.filter((p) => p.id !== id));
    }
    setDeletingId(null);
  }

  const published = posts.filter((p) => p.published).length;
  const drafts = posts.filter((p) => !p.published).length;

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Blog Dashboard</h1>
          <p className="text-sm text-slate-500 mt-1">Manage all your blog posts</p>
        </div>
        <Link
          href="/admin/editor"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90"
          style={{ background: 'linear-gradient(135deg, #0d9488 0%, #20B2AA 100%)' }}
        >
          <FilePlus className="h-4 w-4" />
          New Post
        </Link>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-8">
        {[
          { label: 'Total Posts', value: posts.length, color: '#0d9488', bg: '#ccfbf1' },
          { label: 'Published', value: published, color: '#16a34a', bg: '#dcfce7' },
          { label: 'Drafts', value: drafts, color: '#b45309', bg: '#fef3c7' },
        ].map((s) => (
          <div
            key={s.label}
            className="rounded-2xl px-6 py-5 border"
            style={{ background: s.bg, borderColor: `${s.color}30` }}
          >
            <p className="text-3xl font-extrabold" style={{ color: s.color }}>{s.value}</p>
            <p className="text-sm font-medium text-slate-600 mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      {error && (
        <div
          className="flex items-center gap-3 px-4 py-3 rounded-xl mb-6 text-sm border"
          style={{ background: 'rgba(239,68,68,0.05)', borderColor: 'rgba(239,68,68,0.2)', color: '#dc2626' }}
        >
          <AlertTriangle className="h-4 w-4 shrink-0" />
          {error}
        </div>
      )}

      <div className="bg-white rounded-2xl border overflow-hidden" style={{ borderColor: 'rgba(0,0,0,0.07)' }}>
        <div className="px-6 py-4 border-b flex items-center gap-2" style={{ borderColor: 'rgba(0,0,0,0.06)' }}>
          <BookOpen className="h-4 w-4 text-teal-600" />
          <h2 className="text-sm font-semibold text-slate-700">All Posts</h2>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-16 gap-2 text-slate-400">
            <Loader2 className="h-5 w-5 animate-spin" />
            <span className="text-sm">Loading posts…</span>
          </div>
        ) : posts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-slate-400">
            <BookOpen className="h-10 w-10 mb-3 opacity-30" />
            <p className="text-sm font-medium">No posts yet</p>
            <p className="text-xs mt-1">Create your first post to get started</p>
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b" style={{ borderColor: 'rgba(0,0,0,0.05)' }}>
                {['Title', 'Status', 'Date', 'Actions'].map((h) => (
                  <th
                    key={h}
                    className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-400"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {posts.map((post) => {
                const excerpt = post.excerpt || stripHtml(post.content).slice(0, 100);
                return (
                  <tr
                    key={post.id}
                    className="border-b last:border-0 hover:bg-slate-50 transition-colors"
                    style={{ borderColor: 'rgba(0,0,0,0.05)' }}
                  >
                    <td className="px-6 py-4">
                      <p className="font-semibold text-slate-800 leading-snug">{post.title}</p>
                      {excerpt && (
                        <p className="text-xs text-slate-400 mt-0.5 truncate max-w-xs">{excerpt}</p>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full"
                        style={
                          post.published
                            ? { background: '#dcfce7', color: '#16a34a' }
                            : { background: '#fef3c7', color: '#b45309' }
                        }
                      >
                        {post.published
                          ? <CheckCircle className="h-3 w-3" />
                          : <Circle className="h-3 w-3" />}
                        {post.published ? 'Published' : 'Draft'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-xs text-slate-400 whitespace-nowrap">
                      {new Date(post.created_at).toLocaleDateString('en-IN', {
                        day: 'numeric', month: 'short', year: 'numeric',
                      })}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <Link
                          href={`/admin/editor?id=${post.id}`}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all hover:opacity-80"
                          style={{ background: '#e0f2fe', color: '#0369a1' }}
                        >
                          <Pencil className="h-3 w-3" />
                          Edit
                        </Link>
                        <button
                          onClick={() => handleDelete(post.id)}
                          disabled={deletingId === post.id}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all hover:opacity-80 disabled:opacity-50"
                          style={{ background: '#fee2e2', color: '#dc2626' }}
                        >
                          {deletingId === post.id
                            ? <Loader2 className="h-3 w-3 animate-spin" />
                            : <Trash2 className="h-3 w-3" />}
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
