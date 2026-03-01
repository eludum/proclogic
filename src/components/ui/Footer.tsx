import { RiArrowRightUpLine } from "@remixicon/react"
import Link from "next/link"
import { Logo } from "../../../public/Logo"

const navigation = {
  ProcLogic: [
    { name: "Product", href: "/", external: false },
    { name: "Tarieven", href: "/pricing", external: false },
  ],
  resources: [
    { name: "Veelgestelde vragen", href: "/pricing#faq-title", external: false },
    { name: "Changelog", href: "/changelog", external: false },
  ],
  company: [
    { name: "Contacteer ons", href: "/contact", external: false },
  ],
  legal: [
    { name: "Gebruiksvoorwaarden", href: "/terms", external: false },
    { name: "Privacybeleid", href: "/privacy", external: false },
  ],
  opensource: [
    { name: "GitHub", href: "https://github.com/eludum/proclogic_api", external: true },
  ],
}

export default function Footer() {
  return (
    <footer id="footer">
      <div className="mx-auto max-w-6xl px-3 pb-8 pt-16 sm:pt-24 lg:pt-32">
        <div className="xl:grid xl:grid-cols-3 xl:gap-20">
          <div className="space-y-8">
            <Logo className="w-12 h-12" />
            <p className="text-sm leading-6 text-gray-600 dark:text-gray-400">
              Vind, analyseer en win publieke aanbestedingen eenvoudig met ProcLogic.
              Ontwikkeld in België, gemaakt voor bedrijven die willen groeien.
            </p>
          </div>
          <div className="mt-16 grid grid-cols-1 gap-14 sm:gap-8 md:grid-cols-2 lg:grid-cols-3 xl:col-span-2 xl:mt-0">
            <div>
              <h3 className="text-sm font-semibold leading-6 text-gray-900 dark:text-gray-50">
                ProcLogic
              </h3>
              <ul
                role="list"
                className="mt-6 space-y-4"
                aria-label="Quick links Product"
              >
                {navigation.ProcLogic.map((item) => (
                  <li key={item.name} className="w-fit">
                    <Link
                      className="flex rounded-md text-sm text-gray-500 transition hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-50"
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noopener noreferrer" : undefined}
                    >
                      <span>{item.name}</span>
                      {item.external && (
                        <div className="ml-1 aspect-square size-3 rounded-full bg-gray-100 p-px dark:bg-gray-500/20">
                          <RiArrowRightUpLine
                            aria-hidden="true"
                            className="size-full shrink-0 text-gray-900 dark:text-gray-300"
                          />
                        </div>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold leading-6 text-gray-900 dark:text-gray-50">
                Bronnen
              </h3>
              <ul
                role="list"
                className="mt-6 space-y-4"
                aria-label="Quick links Resources"
              >
                {navigation.resources.map((item) => (
                  <li key={item.name} className="w-fit">
                    <Link
                      className="flex rounded-md text-sm text-gray-500 transition hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-50"
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noopener noreferrer" : undefined}
                    >
                      <span>{item.name}</span>
                      {item.external && (
                        <div className="ml-0.5 aspect-square size-3 rounded-full bg-gray-100 p-px dark:bg-gray-500/20">
                          <RiArrowRightUpLine
                            aria-hidden="true"
                            className="size-full shrink-0 text-gray-900 dark:text-gray-300"
                          />
                        </div>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold leading-6 text-gray-900 dark:text-gray-50">
                Open Source
              </h3>
              <ul
                role="list"
                className="mt-6 space-y-4"
                aria-label="Quick links Open Source"
              >
                {navigation.opensource.map((item) => (
                  <li key={item.name} className="w-fit">
                    <Link
                      className="flex rounded-md text-sm text-gray-500 transition hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-50"
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noopener noreferrer" : undefined}
                    >
                      <span>{item.name}</span>
                      {item.external && (
                        <div className="ml-1 aspect-square size-3 rounded-full bg-gray-100 p-px dark:bg-gray-500/20">
                          <RiArrowRightUpLine
                            aria-hidden="true"
                            className="size-full shrink-0 text-gray-900 dark:text-gray-300"
                          />
                        </div>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold leading-6 text-gray-900 dark:text-gray-50">
                Bedrijf
              </h3>
              <ul
                role="list"
                className="mt-6 space-y-4"
                aria-label="Quick links Company"
              >
                {navigation.company.map((item) => (
                  <li key={item.name} className="w-fit">
                    <Link
                      className="flex rounded-md text-sm text-gray-500 transition hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-50"
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noopener noreferrer" : undefined}
                    >
                      <span>{item.name}</span>
                      {item.external && (
                        <div className="ml-1 aspect-square size-3 rounded-full bg-gray-100 p-px dark:bg-gray-500/20">
                          <RiArrowRightUpLine
                            aria-hidden="true"
                            className="size-full shrink-0 text-gray-900 dark:text-gray-300"
                          />
                        </div>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold leading-6 text-gray-900 dark:text-gray-50">
                Juridisch
              </h3>
              <ul
                role="list"
                className="mt-6 space-y-4"
                aria-label="Quick links Legal"
              >
                {navigation.legal.map((item) => (
                  <li key={item.name} className="w-fit">
                    <Link
                      className="flex rounded-md text-sm text-gray-500 transition hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-50"
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noopener noreferrer" : undefined}
                    >
                      <span>{item.name}</span>
                      {item.external && (
                        <div className="ml-1 aspect-square size-3 rounded-full bg-gray-100 p-px dark:bg-gray-500/20">
                          <RiArrowRightUpLine
                            aria-hidden="true"
                            className="size-full shrink-0 text-gray-900 dark:text-gray-300"
                          />
                        </div>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-gray-200 pt-8 sm:mt-20 sm:flex-row lg:mt-24 dark:border-gray-800">
          <p className="text-sm leading-5 text-gray-500 dark:text-gray-400">
            &copy; {new Date().getFullYear()} ProcLogic is een product van KoseLogic. Alle rechten voorbehouden.
          </p>
          <Link href="https://proclogic.statuspage.io/" target="_blank" rel="noopener noreferrer">
            <div className="rounded-full border border-gray-200 py-1 pl-1 pr-2 dark:border-gray-800">
              <div className="flex items-center gap-1.5">
                <div className="relative size-4 shrink-0">
                  <div className="absolute inset-[1px] rounded-full bg-emerald-500/20 dark:bg-emerald-600/20" />
                  <div className="absolute inset-1 rounded-full bg-emerald-600 dark:bg-emerald-500" />
                </div>
                <span className="text-xs text-gray-700 dark:text-gray-50">
                  Alle systemen operationeel
                </span>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </footer>
  )
}