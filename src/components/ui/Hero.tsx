"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"
import { Searchbar } from "../Searchbar"
import HeroImage from "./HeroImage"

export default function Hero() {
  const [searchTerm, setSearchTerm] = useState<string>("")
  const router = useRouter()

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value)
  }

  const handleSearchSubmit = () => {
    if (searchTerm.trim()) {
      router.push(`https://app.proclogic.be/free/search/${encodeURIComponent(searchTerm)}`)
    }
  }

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
        Vind, analyseer en win overheidsopdrachten. <br /> Start vandaag nog!
      </p>

      <form
        onSubmit={(e) => {
          e.preventDefault()
          handleSearchSubmit()
        }}
        className="mt-12 animate-slide-up-fade max-w-md mx-auto w-full sm:py-1"
        style={{ animationDuration: "1100ms" }}
      >
        <Searchbar
          type="search"
          placeholder="Zoek actieve aanbestedingen"
          value={searchTerm}
          onChange={handleSearchChange}
        />
      </form>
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
