import { createClient } from '@supabase/supabase-js';
import { BlogPostClient } from './blog-post-client';

export async function generateStaticParams() {
  try {
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );
    const { data } = await supabase
      .from('blogs')
      .select('slug')
      .eq('published', true);
    if (data && data.length > 0) {
      return data.map((post: { slug: string }) => ({ slug: post.slug }));
    }
  } catch {
    // no posts yet
  }
  return [{ slug: '_placeholder' }];
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  return <BlogPostClient slug={params.slug} />;
}
