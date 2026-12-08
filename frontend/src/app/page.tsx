import { Navbar } from '@/components/landing/Navbar';
import { Hero } from '@/components/landing/Hero';
import { MetricsStrip } from '@/components/landing/MetricsStrip';
import { ProblemSolutionSection } from '@/components/landing/ProblemSolutionSection';
import { FeaturesShowcase } from '@/components/landing/FeaturesShowcase';
import { DashboardShowcaseSection } from '@/components/landing/DashboardShowcaseSection';
import { IntegrationsSection } from '@/components/landing/IntegrationsSection';
import { HowItWorksSection } from '@/components/landing/HowItWorksSection';
import { Pricing } from '@/components/landing/Pricing';
import { FaqSection } from '@/components/landing/FaqSection';
import { Footer } from '@/components/landing/Footer';
import { MobileAppBottomNav } from '@/components/landing/MobileAppBottomNav';

export const revalidate = 60;

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white pb-20 font-sans text-slate-900 antialiased selection:bg-blue-600 selection:text-white md:pb-0">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <MetricsStrip />
        <ProblemSolutionSection />
        <FeaturesShowcase />
        <DashboardShowcaseSection />
        <IntegrationsSection />
        <HowItWorksSection />
        <Pricing />
        <FaqSection />
      </main>
      <Footer />
      <MobileAppBottomNav />
    </div>
  );
}
