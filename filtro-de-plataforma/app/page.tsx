import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { DownloadsSection } from "@/components/downloads-section"
import { ApiSection } from "@/components/api-section"
import { Footer } from "@/components/footer"
import { ContextualHelp } from "@/components/contextual-help"
import { Onboarding } from "@/components/onboarding"

export default function ChromeForTestingPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <DownloadsSection />
        <ApiSection />
      </main>
      <Footer />
      <ContextualHelp />
      <Onboarding />
    </div>
  )
}
