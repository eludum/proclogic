"use client"

import HeroImage from "./HeroImage"
import SearchDialog from "./SearchDialog"

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="mt-32 flex flex-col items-center justify-center text-center sm:mt-40 px-3"
    >
      <h1
        id="hero-title"
        className="inline-block animate-slide-up-fade bg-linear-to-br from-gray-900 to-gray-800 bg-clip-text p-2 text-4xl font-bold tracking-tighter text-transparent sm:text-6xl md:text-7xl dark:from-gray-50 dark:to-gray-300"
        style={{ animationDuration: "700ms" }}
      >
        Win publieke aanbestedingen
      </h1>
      <p
        className="mt-6 max-w-lg animate-slide-up-fade text-lg text-gray-700 dark:text-gray-400"
        style={{ animationDuration: "900ms" }}
      >
        Vind, analyseer en win overheidsopdrachten. <br /> Start vandaag nog met onze gratis zoekfunctie!
      </p>

      <div className="mt-12 animate-slide-up-fade max-w-lg mx-auto w-full sm:py-1 text-center" style={{ animationDuration: "1100ms" }}>
        <SearchDialog searchTerm="Doorzoek 1.000+ actieve aanbestedingen" />
      </div>
      <div
        className="relative mx-auto mt-20 h-fit w-full max-w-6xl animate-slide-up-fade"
        style={{ animationDuration: "1400ms" }}
      >
        <HeroImage />
        <div
          className="absolute inset-x-0 -bottom-20 -mx-10 h-2/4 bg-linear-to-t from-white via-white to-transparent lg:h-1/4 dark:from-gray-950 dark:via-gray-950"
          aria-hidden="true"
        />
      </div>
    </section>
  )
}
