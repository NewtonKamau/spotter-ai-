import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-teal-900">
      <Navigation />
      <HeroSection />
    </div>
  )
}
