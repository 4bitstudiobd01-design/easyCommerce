import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { Navbar } from '@/components/landing/Navbar';
import { Footer } from '@/components/landing/Footer';
import { MobileAppBottomNav } from '@/components/landing/MobileAppBottomNav';
import { ArrowLeft, Clock, ArrowRight } from 'lucide-react';

export const revalidate = 3600;

interface Post {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  authorName: string;
  category: string;
  publishedAt: string | null;
  readingMinutes: number;
}

interface RelatedPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  readingMinutes: number;
}

const API_ROOT = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api/v1/admin').replace(
  /\/(admin|stores|auth)$/,
  '',
);

async function fetchPost(slug: string): Promise<{ post: Post; related: RelatedPost[] } | null> {
  try {
    const res = await fetch(`${API_ROOT}/blog/posts/${encodeURIComponent(slug)}`, {
      next: { revalidate: 3600 },
    });
    if (!res.ok) return null;
    const payload = (await res.json()) as { data?: { post: Post; related: RelatedPost[] } };
    return payload.data ?? null;
  } catch {
    return null;
  }
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const data = await fetchPost(params.slug);
  if (!data) return { title: 'Post not found | BitCommerce' };

  return {
    title: `${data.post.title} | BitCommerce Blog`,
    description: data.post.excerpt,
    openGraph: {
      title: data.post.title,
      description: data.post.excerpt,
      type: 'article',
    },
  };
}

function formatDate(value: string | null): string {
  if (!value) return '';
  return new Date(value).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const data = await fetchPost(params.slug);

  // A missing or unpublished post is a 404, not an empty page.
  if (!data) notFound();

  const { post, related } = data;
  const paragraphs = post.content.split(/\n\s*\n/).filter(Boolean);

  return (
    <div className="flex min-h-screen flex-col bg-white pb-20 font-sans text-slate-900 antialiased md:pb-0">
      <Navbar />

      <main className="flex-1">
        <header className="relative isolate overflow-hidden px-6 pb-12 pt-12 sm:pt-16">
          <div
            className="bg-grid-slate absolute inset-0 -z-10"
            style={{
              maskImage: 'radial-gradient(ellipse 70% 80% at 50% 0%, #000 40%, transparent 100%)',
              WebkitMaskImage: 'radial-gradient(ellipse 70% 80% at 50% 0%, #000 40%, transparent 100%)',
            }}
            aria-hidden="true"
          />
          <div
            className="absolute left-1/2 top-0 -z-10 h-[360px] w-[760px] -translate-x-1/2 rounded-full bg-blue-400/20 blur-[120px]"
            aria-hidden="true"
          />
          <div className="mx-auto max-w-3xl">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 transition-colors hover:text-slate-900"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              All articles
            </Link>

            <div className="mt-8 flex flex-wrap items-center gap-3 text-sm text-slate-500">
              <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-600/15">
                {post.category}
              </span>
              <span>{formatDate(post.publishedAt)}</span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {post.readingMinutes} min read
              </span>
            </div>

            <h1 className="mt-6 text-4xl font-semibold leading-[1.1] tracking-tight text-slate-900 sm:text-5xl">
              {post.title}
            </h1>

            {post.excerpt && <p className="mt-6 text-lg leading-relaxed text-slate-600">{post.excerpt}</p>}

            <div className="mt-8 flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-b from-blue-500 to-blue-700 text-sm font-medium text-white">
                {post.authorName.charAt(0)}
              </span>
              <span className="text-sm font-medium text-slate-700">{post.authorName}</span>
            </div>
          </div>
        </header>

        <article className="px-6 pb-24 lg:pb-32">
          <div className="mx-auto max-w-3xl border-t border-slate-200 pt-10">
            <div className="space-y-6">
              {paragraphs.map((paragraph, index) => (
                <p key={index} className="text-[17px] leading-[1.8] text-slate-700">
                  {paragraph}
                </p>
              ))}
            </div>

            {related.length > 0 && (
              <section className="mt-16 border-t border-slate-200 pt-10">
                <h2 className="text-xl font-semibold tracking-tight text-slate-900">Related reading</h2>
                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {related.map((item) => (
                    <Link
                      key={item.id}
                      href={`/blog/${item.slug}`}
                      className="group block rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md"
                    >
                      <h3 className="text-base font-semibold leading-snug text-slate-900 transition-colors group-hover:text-blue-700">
                        {item.title}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-sm text-slate-600">{item.excerpt}</p>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-blue-700">
                        Read
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                      </span>
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </div>
        </article>
      </main>

      <Footer />
      <MobileAppBottomNav />
    </div>
  );
}
