import Cta from "@/components/ui/Cta"
import Features from "@/components/ui/Features"
import Hero from "@/components/ui/Hero"
import HowItWorksSection from "@/components/ui/HowItWorks"
import Testimonial from "@/components/ui/Testimonial"

export default function Home() {
  return (
    <main className="flex flex-col overflow-hidden">
      <Hero />
      <HowItWorksSection />
      <Testimonial />
      <Features />
      <Cta />
    </main>
  )
}
