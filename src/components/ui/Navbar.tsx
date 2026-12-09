"use client"

import { siteConfig } from "@/app/siteConfig"
import useScroll from "@/lib/use-scroll"
import { cx } from "@/lib/utils"
import { RiArrowDownSLine, RiBarChart2Line, RiChatSmile2Line, RiCloseLine, RiMenuLine, RiRobot2Line, RiSearchLine } from "@remixicon/react"
import Link from "next/link"
import React from "react"
import { Logo } from "../../../public/Logo"
import { Button } from "../Button"
import SearchDialog from "./SearchDialog"

export function Navigation() {
  const scrolled = useScroll(15)
  const [open, setOpen] = React.useState(false)
  const [productDropdownOpen, setProductDropdownOpen] = React.useState(false)
  const [mobileProductOpen, setMobileProductOpen] = React.useState(false)

  React.useEffect(() => {
    const mediaQuery: MediaQueryList = window.matchMedia("(min-width: 768px)")
    const handleMediaQueryChange = () => {
      setOpen(false)
      setProductDropdownOpen(false)
      setMobileProductOpen(false)
    }

    mediaQuery.addEventListener("change", handleMediaQueryChange)
    handleMediaQueryChange()

    return () => {
      mediaQuery.removeEventListener("change", handleMediaQueryChange)
    }
  }, [])

  // Close dropdown when clicking outside
  React.useEffect(() => {
    const handleClickOutside = () => {
      setProductDropdownOpen(false)
    }

    if (productDropdownOpen) {
      document.addEventListener('click', handleClickOutside)
      return () => document.removeEventListener('click', handleClickOutside)
    }
  }, [productDropdownOpen])

  const features = [
    {
      name: "Aanbevelingen",
      href: "/recommendations",
      icon: <RiSearchLine className="w-5 h-5" />,

      description: "Gepersonaliseerde aanbevelingen"
    },
    {
      name: "Procy",
      href: "/procy",
      icon: <RiChatSmile2Line className="w-5 h-5" />,

      description: "Je intellegente assistent "
    },
    {
      name: "Analyse",
      href: "/analytics",
      icon: <RiBarChart2Line className="w-5 h-5" />,

      description: "Inzicht in toegekende aanbestedingen"
    },
    {
      name: "AI-agents & API",
      href: "/agents",
      icon: <RiRobot2Line className="w-5 h-5" />,

      description: "Koppel Claude, ChatGPT of je eigen agent"
    }
  ]

  return (
    <header
      className={cx(
        "fixed inset-x-3 top-4 z-50 mx-auto flex max-w-6xl transform-gpu animate-slide-down-fade justify-center rounded-xl border border-transparent px-3 py-2 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1.03)] will-change-transform",
        open === true ? (mobileProductOpen ? "h-101 overflow-hidden" : "h-58 overflow-hidden") : "h-16",
        scrolled || open === true
          ? "backdrop-blur-nav max-w-6xl border-gray-100 bg-white/80 shadow-xl shadow-black/5 dark:border-white/15 dark:bg-black/70"
          : "bg-white/0 dark:bg-gray-950/0",
      )}
    >

      <div className="w-full md:my-auto">
        <div className="relative flex items-center justify-between">
          <Link href={siteConfig.baseLinks.home} aria-label="Home">
            <div className="flex items-center">
              <span className="flex size-11 items-center justify-center">
                <Logo className="w-10 h-10" />
              </span>
              <div>
                <span className="hidden sm:block text-md font-semibold text-astral-700 dark:text-gray-50">
                  ProcLogic
                </span>
              </div>
            </div>
          </Link>

          <nav className="hidden md:absolute md:left-1/2 md:top-1/2 md:block md:-translate-x-1/2 md:-translate-y-1/2 md:transform">
            <div className="flex items-center gap-10 font-medium">
              {/* Product Dropdown */}
              <div className="relative">
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    setProductDropdownOpen(!productDropdownOpen)
                  }}
                  className="flex items-center px-2 py-4 text-gray-900 dark:text-gray-50 hover:text-astral-700 dark:hover:text-astral-300 transition-colors"
                >
                  Product
                  <RiArrowDownSLine
                    className={cx(
                      "ml-1 h-4 w-4 transition-transform duration-200",
                      productDropdownOpen ? "rotate-180" : ""
                    )}
                  />
                </button>

                {productDropdownOpen && (
                  <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 w-80 bg-white dark:bg-gray-900 rounded-xl shadow-xl border border-gray-200 dark:border-gray-700 py-2 z-[60]">
                    <div className="px-4 py-2 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                      Functionaliteiten
                    </div>
                    {features.map((feature) => (
                      <Link
                        key={feature.name}
                        href={feature.href}
                        onClick={() => setProductDropdownOpen(false)}
                        className="flex items-start px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors group"
                      >
                        <div className="flex-shrink-0 p-2 bg-astral-50 dark:bg-astral-900/30 rounded-lg text-astral-600 dark:text-astral-400 group-hover:bg-astral-100 dark:group-hover:bg-astral-900/50 transition-colors">
                          {feature.icon}
                        </div>
                        <div className="ml-3 flex-1">
                          <div className="text-sm font-medium text-gray-900 dark:text-gray-100 group-hover:text-astral-700 dark:group-hover:text-astral-300">
                            {feature.name}
                          </div>
                          <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                            {feature.description}
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                className="px-2 py-1 text-gray-900 dark:text-gray-50 hover:text-astral-700 dark:hover:text-astral-300 transition-colors"
                href={siteConfig.baseLinks.pricing}
              >
                Tarieven
              </Link>
              <SearchDialog />
            </div>
          </nav>

          <div className="gap-2 md:flex-row hidden md:flex">
            <Link href="https://app.proclogic.be/">
              <Button className="h-10 font-semibold bg-transparent border border-astral-500 text-astral-700 hover:bg-astral-50 dark:hover:bg-astral-900/20">
                Aanmelden
              </Button>
            </Link>
            <Link href="/pricing">
              <Button className="h-10 font-semibold bg-astral-600 hover:bg-astral-700 text-white">
                Registreer
              </Button>
            </Link>
          </div>

          <div className="flex gap-x-2 md:hidden">
            <Link href="https://app.proclogic.be/">
              <Button className="h-10 font-semibold bg-transparent border border-astral-500 text-astral-700 hover:bg-astral-50 text-xs">
                Aanmelden
              </Button>
            </Link>
            <Link href="/pricing">
              <Button className="h-10 font-semibold bg-astral-600 hover:bg-astral-700 text-white">
                Registreer
              </Button>
            </Link>
            <Button
              onClick={() => setOpen(!open)}
              variant="light"
              className="aspect-square p-2"
            >
              {open ? (
                <RiCloseLine aria-hidden="true" className="size-5" />
              ) : (
                <RiMenuLine aria-hidden="true" className="size-5" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <nav
          className={cx(
            "my-6 flex text-lg ease-in-out will-change-transform md:hidden",
            open ? "" : "hidden",
          )}
        >
          <ul className="space-y-4 font-medium w-full">
            <li>
              <button
                onClick={() => setMobileProductOpen(!mobileProductOpen)}
                className="flex items-center justify-between w-full text-left text-gray-900 dark:text-gray-100 hover:text-astral-700 dark:hover:text-astral-300 transition-colors"
              >
                Product
                <RiArrowDownSLine
                  className={cx(
                    "h-5 w-5 transition-transform duration-200",
                    mobileProductOpen ? "rotate-180" : ""
                  )}
                />
              </button>

              {mobileProductOpen && (
                <ul className="space-y-3 mt-3 ml-4">
                  {features.map((feature) => (
                    <li key={feature.name} onClick={() => setOpen(false)}>
                      <Link
                        href={feature.href}
                        className="flex items-center text-base text-gray-700 dark:text-gray-300 hover:text-astral-700 dark:hover:text-astral-300 transition-colors"
                      >
                        <div className="flex-shrink-0 p-1.5 bg-astral-50 dark:bg-astral-900/30 rounded-md text-astral-600 dark:text-astral-400 mr-3">
                          {feature.icon}
                        </div>
                        {feature.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
            <li onClick={() => setOpen(false)}>
              <Link
                href={siteConfig.baseLinks.pricing}
                className="text-gray-900 dark:text-gray-100 hover:text-astral-700 dark:hover:text-astral-300 transition-colors"
              >
                Tarieven
              </Link>
            </li>
            <li>
              <SearchDialog />
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}