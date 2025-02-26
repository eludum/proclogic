import OpportunityCard from "@/components/ui/Approach"
import Cta from "@/components/ui/Cta"
import Features from "@/components/ui/Features"
import Hero from "@/components/ui/Hero"

export default function Home() {
  return (
    <main className="flex flex-col overflow-hidden">
      <Hero />
      <OpportunityCard />
      <Features />
      <Cta />
    </main>
  )
}
