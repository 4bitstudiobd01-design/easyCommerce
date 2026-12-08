import { Reveal } from './Reveal';

const STEPS = [
  {
    title: 'Create your store',
    desc: 'Sign up with your email and pick a store name. Your shop gets its own bitcommerce.app address.',
  },
  {
    title: 'Add your products',
    desc: 'Enter products with their variants and prices, and set opening stock for each warehouse.',
  },
  {
    title: 'Connect payments and delivery',
    desc: 'Add your SSLCommerz and courier credentials in settings.',
  },
  {
    title: 'Take orders',
    desc: 'Share your store link and handle every order from one list.',
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="scroll-mt-16 px-6 py-24 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium text-blue-600">Getting started</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
            Four steps to your first order
          </h2>
        </Reveal>

        <div className="relative mt-16">
          <span
            className="absolute left-[12.5%] right-[12.5%] top-6 hidden h-px bg-gradient-to-r from-blue-200 via-blue-400 to-blue-200 lg:block"
            aria-hidden="true"
          />
          <ol className="relative grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {STEPS.map((step, idx) => (
            <Reveal as="li" key={step.title} delay={idx * 120} className="relative text-center">
              <span className="relative mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-blue-200 bg-white font-mono text-sm font-medium tabular-nums text-blue-600 shadow-[0_0_0_6px_#fff]">
                0{idx + 1}
              </span>
              <h3 className="mt-6 text-base font-semibold text-slate-900">{step.title}</h3>
              <p className="mx-auto mt-2 max-w-[240px] text-sm leading-relaxed text-slate-600">{step.desc}</p>
            </Reveal>
          ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
