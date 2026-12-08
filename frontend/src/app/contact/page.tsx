'use client';

import { useState } from 'react';
import type { FormEvent } from 'react';
import Link from 'next/link';
import type { LucideIcon } from 'lucide-react';
import { ArrowRight, CheckCircle2, CreditCard, HelpCircle, LayoutDashboard, Send } from 'lucide-react';
import { Navbar } from '@/components/landing/Navbar';
import { Footer } from '@/components/landing/Footer';
import { MobileAppBottomNav } from '@/components/landing/MobileAppBottomNav';
import { PageHero } from '@/components/landing/PageHero';
import { Reveal } from '@/components/landing/Reveal';
import { useSubmitContactMessageMutation } from '@/features/admin/api/adminApi';

const SUBJECTS = ['General question', 'Setting up my store', 'Payments or couriers', 'Plans and billing'];

const SHORTCUTS: { title: string; desc: string; href: string; icon: LucideIcon }[] = [
  { title: 'Common questions', desc: 'Setup, payments, couriers and data', href: '/#faq', icon: HelpCircle },
  { title: 'Plans and prices', desc: 'Compare the free and paid plans', href: '/#pricing', icon: CreditCard },
  { title: 'Already selling with us?', desc: 'Sign in to your dashboard', href: '/login', icon: LayoutDashboard },
];

const labelClass = 'mb-1.5 block text-sm font-medium text-slate-700';
const inputClass =
  'h-11 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-900 shadow-sm placeholder:text-slate-400 transition-colors hover:border-slate-300 focus:border-blue-600 focus:outline-none focus:ring-4 focus:ring-blue-600/10';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: SUBJECTS[0],
    message: '',
  });

  const [submitContactMessage, { isLoading }] = useSubmitContactMessageMutation();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    try {
      await submitContactMessage({
        name: formData.name,
        email: formData.email,
        phone: formData.phone || undefined,
        subject: formData.subject,
        message: formData.message,
      }).unwrap();
      setSubmitted(true);
    } catch (err: unknown) {
      const message = (err as { data?: { message?: string | string[] } })?.data?.message;
      setErrorMsg(
        (Array.isArray(message) ? message[0] : message) || 'Your message could not be sent. Please try again.',
      );
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-white pb-20 font-sans text-slate-900 antialiased md:pb-0">
      <Navbar />

      <main className="flex-1">
        <PageHero
          eyebrow="Contact"
          title="Talk to the BitCommerce team"
          description="Questions about setting up your store, payments, couriers or plans. Send us a message and we will reply by email."
        />

        <section className="px-6 pb-24 lg:pb-32">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 lg:grid-cols-12">
            <Reveal className="space-y-3 lg:col-span-4">
              {SHORTCUTS.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.title}
                    href={item.href}
                    className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:border-blue-200 hover:shadow-md"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                      <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-medium text-slate-900">{item.title}</span>
                      <span className="mt-0.5 block text-sm text-slate-500">{item.desc}</span>
                    </span>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-blue-600"
                      aria-hidden="true"
                    />
                  </Link>
                );
              })}
            </Reveal>

            <Reveal
              delay={120}
              className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-[0_32px_64px_-32px_rgba(15,23,42,0.25)] ring-1 ring-slate-900/5 sm:p-10 lg:col-span-8"
            >
              {submitted ? (
                <div className="py-10 text-center" role="status">
                  <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                    <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <h2 className="mt-5 text-2xl font-semibold tracking-tight text-slate-900">Message sent</h2>
                  <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-slate-600">
                    Thanks for writing. We will reply to {formData.email} by email.
                  </p>
                </div>
              ) : (
                <>
                  <h2 className="text-2xl font-semibold tracking-tight text-slate-900">Send a message</h2>
                  <p className="mt-2 text-sm text-slate-600">All fields are required unless marked optional</p>

                  <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="contact-name" className={labelClass}>
                          Full name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          autoComplete="name"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="Rahim Uddin"
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label htmlFor="contact-email" className={labelClass}>
                          Email
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          autoComplete="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="you@yourstore.com"
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="contact-phone" className={labelClass}>
                          Mobile number <span className="font-normal text-slate-500">(optional)</span>
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          autoComplete="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="01712345678"
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label htmlFor="contact-subject" className={labelClass}>
                          Topic
                        </label>
                        <select
                          id="contact-subject"
                          value={formData.subject}
                          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                          className={inputClass}
                        >
                          {SUBJECTS.map((subject) => (
                            <option key={subject} value={subject}>
                              {subject}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-message" className={labelClass}>
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        required
                        rows={5}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Tell us about your shop and your question"
                        className={`${inputClass} h-auto resize-none py-3`}
                      />
                    </div>

                    {errorMsg && (
                      <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-3 text-sm text-rose-800">
                        {errorMsg}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={isLoading}
                      className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-blue-600 text-sm font-medium text-white shadow-[0_8px_24px_-8px_rgba(37,99,235,0.6)] transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      {isLoading ? 'Sending' : 'Send message'}
                    </button>
                  </form>
                </>
              )}
            </Reveal>
          </div>
        </section>
      </main>

      <Footer />
      <MobileAppBottomNav />
    </div>
  );
}
