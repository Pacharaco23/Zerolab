import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { ProblemSolution } from "@/components/problem-solution"
import { ValueProposition } from "@/components/value-proposition"
import { PricingSection } from "@/components/pricing-section"
import { CommunitySection } from "@/components/community-section"
import { FinalCTA } from "@/components/final-cta"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <HeroSection />
        <ProblemSolution />
        <ValueProposition />
        <PricingSection />
        <CommunitySection />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  )
}
