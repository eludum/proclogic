"use client"

import { Sparkles } from 'lucide-react'
import { useEffect, useState } from 'react'
import HeroImage from "./HeroImage"
import SearchDialog from "./SearchDialog"

export default function Hero() {
  const [countNumber, setCountNumber] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      if (countNumber < 1000) {
        setCountNumber(prev => Math.min(prev + 33, 1000))
      } else {
        clearInterval(interval)
      }
    }, 30)

    return () => clearInterval(interval)
  }, [countNumber])

  return (
    <section
      aria-labelledby="hero-title"
      className="mt-24 flex flex-col items-center justify-center text-center sm:mt-32 px-3 relative"
    >

      {/* Hero pill badge */}
      <div className="mb-8 animate-fade-in flex items-center gap-2 rounded-full bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700 shadow-sm border border-gray-200 dark:bg-gray-800/70 dark:text-gray-300 dark:border-gray-700">
        <Sparkles size={16} className="text-astral-500" />
        <span>De slimste oplossing voor overheidsopdrachten</span>
      </div>

      {/* Main heading with animated gradient */}
      <h1
        id="hero-title"
        className="inline-block animate-slide-up-fade bg-gradient-to-br from-astral-700 via-astral-600 to-astral-700 bg-clip-text p-2 text-5xl font-bold tracking-tighter text-transparent sm:text-6xl md:text-7xl dark:from-astral-400 dark:via-astral-300 dark:to-astral-400"
        style={{ animationDuration: "700ms" }}
      >
        Win overheidsopdrachten
      </h1>

      <p
        className="mt-6 max-w-3xl animate-slide-up-fade text-lg text-gray-700 dark:text-gray-300"
        style={{ animationDuration: "900ms" }}
      >
        Vind, analyseer en win sneller publieke aanbestedingen.
        Vergroot je kansen op succes door snel en efficiënt overheidsopdrachten te vinden die perfect passen bij je bedrijf.
      </p>

      {/* Search with animated counter */}
      <div className="mt-12 animate-slide-up-fade max-w-lg mx-auto w-full sm:py-1 text-center relative" style={{ animationDuration: "1100ms" }}>
        <SearchDialog searchTerm={`Doorzoek ${countNumber}+ actieve aanbestedingen`} />
      </div>

      {/* Hero image with better handling for dark mode */}
      <div
        className="relative mx-auto mt-30 h-fit w-full max-w-6xl animate-slide-up-fade overflow-hidden rounded-xl shadow-xl"
        style={{ animationDuration: "1400ms" }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-astral-500/10 to-astral-500/10 mix-blend-overlay pointer-events-none"></div>
        <HeroImage />
        <div
          className="absolute inset-x-0 -bottom-20 -mx-10 h-2/4 bg-gradient-to-t from-white via-white to-transparent lg:h-1/4 dark:from-gray-950 dark:via-gray-950"
          aria-hidden="true"
        />
      </div>
    </section>
  )
}