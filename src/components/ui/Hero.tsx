"use client"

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
      className="flex flex-col items-center justify-center text-center mt-20 sm:mt-32 px-3 relative"
    >

      {/* Open source badge */}
      <div
        className="mb-4 animate-slide-up-fade"
        style={{ animationDuration: "500ms" }}
      >
        <span className="inline-flex items-center gap-2 rounded-full bg-astral-50 px-4 py-1.5 text-sm font-medium text-astral-700 ring-1 ring-inset ring-astral-700/10 dark:bg-astral-900/30 dark:text-astral-300 dark:ring-astral-300/20">
          <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
          Het eerste volledig open source publieke aanbestedingsplatform
        </span>
      </div>

      {/* Main heading with animated gradient */}
      <h1
        id="hero-title"
        className="mt-4 inline-block animate-slide-up-fade bg-gradient-to-br from-astral-700 via-astral-600 to-astral-700 bg-clip-text p-2 text-4xl font-bold tracking-tighter text-transparent sm:text-6xl md:text-7xl dark:from-astral-400 dark:via-astral-300 dark:to-astral-400"
        style={{ animationDuration: "700ms" }}
      >
        Win publieke aanbestedingen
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
        <SearchDialog searchTerm={`Zoek uit ${countNumber}+ actieve aanbestedingen`} />
      </div>

      {/* Hero image with better handling for dark mode */}
      <div
        className="relative mx-auto mt-15 h-fit w-full max-w-6xl animate-slide-up-fade overflow-hidden rounded-xl shadow-xl"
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