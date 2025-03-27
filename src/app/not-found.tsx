import { Button } from "@/components/Button"
import { ArrowAnimated } from "@/components/ui/ArrowAnimated"
import Link from "next/link"
import { Logo } from "../../public/Logo"
import { siteConfig } from "./siteConfig"

export default function NotFound() {
  return (
    <div className="flex h-screen flex-col items-center justify-center">
      <Link href={siteConfig.baseLinks.home}>
        <Logo className="mt-6 h-10" />
      </Link>
      <p className="mt-6 text-4xl font-semibold text-astral-600 sm:text-5xl dark:text-astral-500">
        404
      </p>
      <h1 className="mt-4 text-2xl font-semibold text-astral-600 dark:text-gray-50">
        Pagina niet gevonden
      </h1>
      <p className="mt-2 text-center text-sm text-gray-600 dark:text-gray-400">
        Oeps! Het lijkt erop dat deze pagina met vakantie is… of misschien verstopt hij zich expres.<br></br><br></br>

        In de tussentijd kan je: <br></br>
        - Terug naar de homepage gaan<br></br>
        - Je scherm streng aankijken en hopen dat de pagina spontaan verschijnt<br></br>
        -  Een koffiepauze nemen
      </p>
      <Button asChild className="group mt-8" variant="light">
        <Link href={siteConfig.baseLinks.home}>
          Terug
          <ArrowAnimated
            className="stroke-gray-900 dark:stroke-gray-50"
            aria-hidden="true"
          />
        </Link>
      </Button>
    </div>
  )
}
