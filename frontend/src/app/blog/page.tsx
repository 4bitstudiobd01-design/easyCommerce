import Link from 'next/link';
import type { Metadata } from 'next';
import { Navbar } from '@/components/landing/Navbar';
import { Footer } from '@/components/landing/Footer';
import { ArrowRight, Clock } from 'lucide-react';
import { MobileAppBottomNav } from '@/components/landing/MobileAppBottomNav';
import { PageHero } from '@/components/landing/PageHero';
import { Reveal } from '@/components/landing/Reveal';

export const metadata: Metadata = {
  title: 'Blog | BitCommerce',
  description:
    'Practical guides on running an online store in Bangladesh — payments, delivery, and growing your business.',
};

// Posts change rarely; regenerate hourly rather than on every visit.
export const revalidate = 3600;

interface PostSummary {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  authorName: string;
  category: string;
  coverImageUrl: string | null;
  publishedAt: string | null;
  readingMinutes: number;
}

const API_ROOT = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api/v1/admin').replace(
  /\/(admin|stores|auth)$/,
  '',
);

async function fetchPosts(): Promise<PostSummary[]> {
  try {
    const res = await fetch(`${API_ROOT}/blog/posts`, { next: { revalidate: 3600 } });
    if (!res.ok) return [];
    const payload = (await res.json()) as { data?: PostSummary[] };
    return payload.data ?? [];
  } catch {
    return [];
  }
}

function formatDate(value: string | null): string {
  if (!value) return '';
  return new Date(value).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export default async function BlogIndexPage() {
  const posts = await fetchPosts();
  const [featured, ...rest] = posts;

  return (
    <div className="flex min-h-screen flex-col bg-white pb-20 font-sans text-slate-900 antialiased md:pb-0">
      <Navbar />

      <main className="flex-1">
        <PageHero
          eyebrow="Blog"
          title="Running an online business in Bangladesh"
          description="Practical notes on payments, delivery and growth, written for sellers who ship orders every day."
        />

        <section className="px-6 pb-24 lg:pb-32">
          <div className="mx-auto max-w-6xl">
            {posts.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 py-20 text-center">
                <p className="text-base font-medium text-slate-900">No posts published yet</p>
                <p className="mt-1 text-sm text-slate-500">New articles will appear here</p>
              </div>
            ) : (
              <div className="space-y-6">
                <Reveal>
                  <Link
                    href={`/blog/${featured.slug}`}
                    className="group relative block overflow-hidden rounded-3xl bg-slate-950 p-8 text-white shadow-[0_32px_64px_-32px_rgba(15,23,42,0.5)] sm:p-12"
                  >
                    <div className="bg-grid-white pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
                    <div
                      className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-blue-600/40 blur-3xl transition-colors duration-500 group-hover:bg-blue-500/50"
                      aria-hidden="true"
                    />
                    <div className="relative max-w-3xl">
                      <div className="flex flex-wrap items-center gap-3 text-sm text-slate-400">
                        <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-blue-200 ring-1 ring-inset ring-white/15">
                          {featured.category}
                        </span>
                        <span>{formatDate(featured.publishedAt)}</span>
                        <span className="flex items-center gap-1.5">
                          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                          {featured.readingMinutes} min read
                        </span>
                      </div>
                      <h2 className="mt-6 text-3xl font-semibold tracking-tight sm:text-4xl">{featured.title}</h2>
                      <p className="mt-4 text-base leading-relaxed text-slate-300">{featured.excerpt}</p>
                      <span className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-blue-300">
                        Read article
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                </Reveal>

                {rest.length > 0 && (
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {rest.map((post, idx) => (
                      <Reveal key={post.id} delay={(idx % 3) * 100}>
                        <Link
                          href={`/blog/${post.slug}`}
                          className="group flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md sm:p-8"
                        >
                          <div className="flex items-center gap-3 text-sm text-slate-500">
                            <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-700">
                              {post.category}
                            </span>
                            <span className="flex items-center gap-1.5">
                              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                              {post.readingMinutes} min
                            </span>
                          </div>
                          <h3 className="mt-5 text-lg font-semibold leading-snug text-slate-900 transition-colors group-hover:text-blue-700">
                            {post.title}
                          </h3>
                          <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{post.excerpt}</p>
                          <span className="mt-6 text-sm text-slate-400">{formatDate(post.publishedAt)}</span>
                        </Link>
                      </Reveal>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
      <MobileAppBottomNav />
    </div>
  );
}
