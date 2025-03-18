"use client"
import Balancer from "react-wrap-balancer"
import { Button } from "../Button"

export default function Cta() {
  return (
    <section
      aria-labelledby="cta-title"
      className="mx-auto mb-20 mt-32 max-w-6xl p-1 px-2 sm:mt-56"
    >
      <div className="relative flex items-center justify-center">
        <div
          className="mask pointer-events-none absolute -z-10 select-none opacity-70"
          aria-hidden="true"
        >
          <div className="flex size-full flex-col gap-2">
            {Array.from({ length: 20 }, (_, idx) => (
              <div key={`outer-${idx}`}>
                <div className="flex size-full gap-2">
                  {Array.from({ length: 41 }, (_, idx2) => (
                    <div key={`inner-${idx}-${idx2}`}>
                      <div className="size-5 rounded-md shadow-sm shadow-astral-500/20 ring-1 ring-black/5 dark:shadow-astral-500/20 dark:ring-white/5"></div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="max-w-4xl">
          <div className="flex flex-col items-center justify-center text-center">
            <div>
              <h3
                id="cta-title"
                className="inline-block bg-gradient-to-t from-astral-700 to-astral-500 bg-clip-text p-2 text-4xl font-bold tracking-tighter text-transparent md:text-6xl dark:from-astral-400 dark:to-astral-300"
              >
                Laat ons je helpen meer aanbestedingen te winnen
              </h3>
              <p className="mx-auto mt-4 max-w-2xl text-gray-600 sm:text-lg dark:text-gray-400">
                <Balancer>
                  Ontdek hoe ProcLogic je succespercentage bij aanbestedingen kan verhogen met een persoonlijke demonstratie.
                </Balancer>
              </p>
            </div>
            <div className="mt-14 w-full rounded-[16px] bg-gray-300/5 p-1.5 ring-1 ring-black/[3%] backdrop-blur-sm dark:bg-gray-900/10 dark:ring-white/[3%]">
              <div className="rounded-xl bg-white p-6 shadow-lg shadow-astral-500/10 ring-1 ring-black/5 dark:bg-gray-950 dark:shadow-astral-500/10 dark:ring-white/5">
                <div className="flex flex-col items-center">
                  <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                    Boek een gratis demonstratie
                  </h4>
                  <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-lg">
                    In 30 minuten leggen we uit hoe ProcLogic werkt en beantwoorden we al je vragen over het vinden en winnen van aanbestedingen.
                  </p>
                  <Button
                    className="w-full sm:w-auto px-6 py-3 bg-astral-600 hover:bg-astral-700 dark:bg-astral-600 dark:hover:bg-astral-700"
                    type="button"
                    variant="primary"
                    onClick={() => window.open("https://calendly.com/koselogic-info/30min", "_blank")}
                  >
                    Plan een demo gesprek
                  </Button>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 text-sm">
              <div className="flex items-center">
                <svg className="h-5 w-5 text-astral-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
                </svg>
                <span className="ml-2 text-gray-600 dark:text-gray-400">Persoonlijke begeleiding</span>
              </div>
              <div className="flex items-center">
                <svg className="h-5 w-5 text-astral-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
                </svg>
                <span className="ml-2 text-gray-600 dark:text-gray-400">30 minuten</span>
              </div>
              <div className="flex items-center">
                <svg className="h-5 w-5 text-astral-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
                </svg>
                <span className="ml-2 text-gray-600 dark:text-gray-400">Volledig gratis</span>
              </div>
            </div>

            <p className="mt-6 text-sm text-gray-600 dark:text-gray-400">
              Geen tijd voor een demo?{" "}
              <a
                href="/pricing"
                className="font-semibold text-astral-600 hover:text-astral-500 dark:text-astral-500 dark:hover:text-astral-400"
              >
                Bekijk onze prijsplannen
              </a>{" "}
              en start direct.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}