"use client"

import { Award, BarChart3, Sparkles, Target } from 'lucide-react'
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
        <Sparkles size={16} className="text-indigo-500" />
        <span>De slimste oplossing voor overheidsopdrachten</span>
      </div>

      {/* Main heading with animated gradient */}
      <h1
        id="hero-title"
        className="inline-block animate-slide-up-fade bg-gradient-to-br from-indigo-700 via-indigo-600 to-indigo-700 bg-clip-text p-2 text-5xl font-bold tracking-tighter text-transparent sm:text-6xl md:text-7xl dark:from-indigo-400 dark:via-indigo-300 dark:to-indigo-400"
        style={{ animationDuration: "700ms" }}
      >
        Win publieke aanbestedingen
      </h1>

      <p
        className="mt-6 max-w-2xl animate-slide-up-fade text-lg text-gray-700 dark:text-gray-300"
        style={{ animationDuration: "900ms" }}
      >
        Vind, analyseer en win overheidsopdrachten met onze AI-oplossing.
        <br className="hidden sm:block" />
        <span className="font-semibold text-indigo-600 dark:text-indigo-400">3x hogere slagingskans</span> dan traditionele methoden.
      </p>

      {/* Feature highlights */}
      <div className="mt-10 animate-slide-up-fade grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl mx-auto" style={{ animationDuration: "1000ms" }}>
        <div className="flex flex-col items-center p-4 rounded-lg bg-white/80 shadow-sm border border-gray-100 dark:bg-gray-800/50 dark:border-gray-700">
          <Target className="text-indigo-500 mb-2" size={24} />
          <h3 className="font-medium">Gerichte matches</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">Perfect passende opdrachten voor uw bedrijf</p>
        </div>
        <div className="flex flex-col items-center p-4 rounded-lg bg-white/80 shadow-sm border border-gray-100 dark:bg-gray-800/50 dark:border-gray-700">
          <BarChart3 className="text-indigo-500 mb-2" size={24} />
          <h3 className="font-medium">Concurrentieanalyse</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">Ken uw concurrenten en hun strategieën</p>
        </div>
        <div className="flex flex-col items-center p-4 rounded-lg bg-white/80 shadow-sm border border-gray-100 dark:bg-gray-800/50 dark:border-gray-700">
          <Award className="text-indigo-500 mb-2" size={24} />
          <h3 className="font-medium">Winnende offertes</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">AI-gegenereerde voorstellen met hoge slagingskans</p>
        </div>
      </div>

      {/* Search with animated counter */}
      <div className="mt-12 animate-slide-up-fade max-w-lg mx-auto w-full sm:py-1 text-center relative" style={{ animationDuration: "1100ms" }}>
        <SearchDialog searchTerm={`Doorzoek ${countNumber}+ actieve aanbestedingen`} />
      </div>

      {/* Hero image with better handling for dark mode */}
      <div
        className="relative mx-auto mt-20 h-fit w-full max-w-6xl animate-slide-up-fade overflow-hidden rounded-xl shadow-xl"
        style={{ animationDuration: "1400ms" }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 to-indigo-500/10 mix-blend-overlay pointer-events-none"></div>
        <HeroImage />
        <div
          className="absolute inset-x-0 -bottom-20 -mx-10 h-2/4 bg-gradient-to-t from-white via-white to-transparent lg:h-1/4 dark:from-gray-950 dark:via-gray-950"
          aria-hidden="true"
        />
      </div>

      {/* CTA Section */}
      <div className="mt-8 max-w-3xl mx-auto text-center animate-fade-in">
        <p className="text-lg font-medium text-gray-900 dark:text-gray-100">Klaar om meer aanbestedingen te winnen?</p>
        <div className="mt-4 flex flex-col sm:flex-row justify-center items-center gap-4">
          <button className="w-full sm:w-auto px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow-sm hover:bg-indigo-700 transition-colors dark:bg-indigo-700 dark:hover:bg-indigo-600">
            Begin gratis
          </button>
          <button className="w-full sm:w-auto px-6 py-3 bg-white border border-indigo-200 text-indigo-700 font-semibold rounded-lg shadow-sm hover:bg-indigo-50 transition-colors dark:bg-gray-800 dark:border-indigo-700 dark:text-indigo-300 dark:hover:bg-gray-700">
            Bekijk de demo
          </button>
        </div>
      </div>
    </section>
  )
}