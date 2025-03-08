import OpportunityCard from "@/components/ui/Approach"
import Cta from "@/components/ui/Cta"
import Features from "@/components/ui/Features"
import Hero from "@/components/ui/Hero"
import Testimonial from "@/components/ui/Testimonial"

export default function Home() {
  return (
    <main className="flex flex-col overflow-hidden">
      <Hero />
      <OpportunityCard />
      <Testimonial />
      <Features />
      <Cta />
    </main>
  )
}
