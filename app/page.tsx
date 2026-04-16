import SiteHeader from '@/components/site-header'
import Hero from '@/components/hero'
import TrustBar from '@/components/trust-bar'
import ProductShowcase from '@/components/product-showcase'
import HowItWorks from '@/components/how-it-works'
import Benefits from '@/components/benefits'
import TimeSavedCalculator from '@/components/time-saved-calculator'
import FeaturesGrid from '@/components/features-grid'
import ComparisonSection from '@/components/comparison-section'
import Testimonials from '@/components/testimonials'
import Pricing from '@/components/pricing'
import FinalCta from '@/components/final-cta'
import SiteFooter from '@/components/site-footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-[#09090B] overflow-x-hidden">
      <SiteHeader />
      <Hero />
      <TrustBar />
      <ProductShowcase />
      <HowItWorks />
      <Benefits />
      <TimeSavedCalculator />
      <FeaturesGrid />
      <ComparisonSection />
      <Testimonials />
      <Pricing />
      <FinalCta />
      <SiteFooter />
    </main>
  )
}
