import type { ReactNode } from 'react';

interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  /** Extra content under the description, such as dates or actions. */
  children?: ReactNode;
}

/** Shared hero for the public marketing pages: grid backdrop, soft blue glow, centred copy. */
export function PageHero({ eyebrow, title, description, children }: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden px-6 pb-16 pt-16 sm:pt-20 lg:pb-20">
      <div
        className="bg-grid-slate absolute inset-0 -z-10"
        style={{
          maskImage: 'radial-gradient(ellipse 70% 70% at 50% 0%, #000 40%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 70% 70% at 50% 0%, #000 40%, transparent 100%)',
        }}
        aria-hidden="true"
      />
      <div
        className="absolute left-1/2 top-0 -z-10 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-blue-400/20 blur-[120px]"
        aria-hidden="true"
      />
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-sm font-medium text-blue-600">{eyebrow}</p>
        <h1 className="mt-4 text-4xl font-semibold leading-[1.1] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        {description && (
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">{description}</p>
        )}
        {children}
      </div>
    </section>
  );
}
