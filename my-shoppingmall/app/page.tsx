import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { HistorySection } from "@/components/history-section"
import { ValuesSection } from "@/components/values-section"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <HistorySection />
        <ValuesSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  )
}
