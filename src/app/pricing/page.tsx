"use client"
import { Badge } from "@/components/Badge"
import { Button } from "@/components/Button"
import { Switch } from "@/components/Switch"
import { Tooltip } from "@/components/Tooltip"
import { ArrowAnimated } from "@/components/ui/ArrowAnimated"

import { cx } from "@/lib/utils"
import {
  RiCheckLine,
  RiFileTextLine,
  RiInformationLine,
  RiNotificationLine,
  RiSearchLine,
  RiSubtractLine,
} from "@remixicon/react"
import Link from "next/link"
import { Fragment, useState } from "react"

interface Plan {
  name: string
  price: string
  yearlyPrice: string
  description: string
  capacity: string[]
  features: string[]
  isRecommended: boolean
  isCustom: boolean
  buttonText: string
  buttonLink: string
}

const plans: Plan[] = [
  {
    name: "Starter",
    price: "€89",
    yearlyPrice: "€75",
    description:
      "Voor bedrijven die regelmatig inschrijven op aanbestedingen.",
    capacity: ["Onbeperkt aantal gebruikers", "Direct starten"],
    features: [
      "Zoeken op titel en beschrijving",
      "Bekijk actieve aanbestedingen",
      "Zie deadlines en sectoren",
      "AI-samenvatting van publicaties",
      "Aanbevelingen op maat",
      "Volgen van publicaties",
      "Dagelijkse mails (onbeperkt)",
    ],
    isRecommended: true,
    isCustom: false,
    buttonText: "Begin direct",
    buttonLink: "#",
  },
  {
    name: "Team",
    price: "€189",
    yearlyPrice: "€159",
    description:
      "Uitgebreide mogelijkheden voor teams die meerdere aanbestedingen volgen.",
    capacity: ["Onbeperkt aantal gebruikers", "Premium ondersteuning"],
    features: [
      "Alles uit Starter",
      "Verwerking van alle documenten",
      "AI-samenvatting van alle bestanden",
      "Werkruimtes voor interne documenten",
      "Concurrentieanalyse en rapportages",
      "Dagelijkse relevante publicaties (onbeperkt)",
      "Geavanceerde profielconfiguratie",
    ],
    isRecommended: false,
    isCustom: false,
    buttonText: "Begin nu",
    buttonLink: "#",
  },
  {
    name: "Custom",
    price: "Op maat",
    yearlyPrice: "Op maat",
    description:
      "Enterprise-oplossing voor grotere organisaties met specifieke wensen.",
    capacity: ["Onbeperkt aantal gebruikers", "Persoonlijke accountmanager"],
    features: [
      "Alles uit Team",
      "API-integratie",
      "Op maat ontwikkelde AI-modellen",
      "Single Sign-On (SSO)",
      "SLA-garanties",
      "Uitgebreide analysemogelijkheden",
      "Aangepaste workflows",
    ],
    isRecommended: false,
    isCustom: true,
    buttonText: "Neem contact op",
    buttonLink: "#",
  },
]

interface Feature {
  name: string
  plans: Record<string, boolean | string>
  tooltip?: string
}

interface Section {
  name: string
  features: Feature[]
}

const sections: Section[] = [
  {
    name: "Zoeken & Weergave",
    features: [
      {
        name: "Zoeken op titel en beschrijving",
        tooltip: "Doorzoek aanbestedingen op relevante trefwoorden en beschrijvingen.",
        plans: { "Starter": true, "Team": true, "Custom": true },
      },
      {
        name: "Bekijk actieve aanbestedingen",
        tooltip: "Zie alle aanbestedingen die momenteel actief zijn.",
        plans: { "Starter": true, "Team": true, "Custom": true },
      },
      {
        name: "Documenten bekijken",
        tooltip: "Toegang tot de documenten die bij aanbestedingen worden geleverd.",
        plans: { "Starter": "Alle documenten", "Team": "Alle documenten", "Custom": "Alle documenten" },
      },
      {
        name: "Deadlines en sectoren",
        tooltip: "Bekijk belangrijke deadlines en sectorcategorieën.",
        plans: { "Starter": true, "Team": true, "Custom": true },
      },
    ],
  },
  {
    name: "AI & Intelligentie",
    features: [
      {
        name: "AI-samenvatting beschrijving",
        tooltip: "Laat AI de belangrijkste punten uit de beschrijving halen.",
        plans: { "Starter": true, "Team": true, "Custom": true },
      },
      {
        name: "AI-samenvatting alle documenten",
        tooltip: "AI verwerkt en vat alle documenten samen voor een compleet overzicht.",
        plans: { "Team": true, "Custom": true },
      },
      {
        name: "Aanbevelingen op maat",
        tooltip: "Krijg persoonlijke aanbevelingen die passen bij uw bedrijfsprofiel.",
        plans: { "Starter": true, "Team": true, "Custom": true },
      },
      {
        name: "Concurrentieanalyse",
        tooltip: "Inzicht in wat concurrenten hebben gewonnen en voor welk bedrag.",
        plans: { "Team": true, "Custom": true },
      },
      {
        name: "Op maat ontwikkelde AI-modellen",
        tooltip: "Specifiek voor uw sector aangepaste AI-modellen.",
        plans: { "Custom": true },
      },
    ],
  },
  {
    name: "Werkproces",
    features: [
      {
        name: "Updates via e-mail",
        tooltip: "Ontvang updates wanneer aanbestedingen worden aangepast.",
        plans: { "Starter": true, "Team": true, "Custom": true },
      },
      {
        name: "Dagelijkse relevante publicaties",
        tooltip: "AI selecteert dagelijks de meest relevante aanbestedingen voor u.",
        plans: { "Starter": "Onbeperkt", "Team": "Onbeperkt", "Custom": "Onbeperkt" },
      },
      {
        name: "Werkruimtes",
        tooltip: "Organiseer uw werk in aparte werkruimtes voor verschillende projecten.",
        plans: { "Team": true, "Custom": true },
      },
      {
        name: "Interne documenten koppelen",
        tooltip: "Voeg interne documenten zoals prijslijsten toe aan aanbestedingen.",
        plans: { "Team": true, "Custom": true },
      },
      {
        name: "Aangepaste workflows",
        tooltip: "Creëer workflows specifiek voor uw organisatie.",
        plans: { "Custom": true },
      },
    ],
  },
  {
    name: "Ondersteuning",
    features: [
      {
        name: "Onboarding & training",
        plans: { "Starter": "€99 eenmalig (optioneel)", "Team": "Inbegrepen", "Custom": "Inbegrepen + aangepast" },
      },
      {
        name: "Gebruikers",
        plans: { "Starter": "Onbeperkt", "Team": "Onbeperkt", "Custom": "Onbeperkt" },
      },
      {
        name: "Profielconfiguratie",
        plans: { "Starter": "Basis", "Team": "Geavanceerd", "Custom": "Op maat" },
      },
      {
        name: "SLA-garanties",
        plans: { "Custom": true },
      },
      {
        name: "Persoonlijke accountmanager",
        plans: { "Custom": true },
      },
    ],
  },
]

export default function Pricing() {
  const [yearly, setYearly] = useState(false)

  // Calculate prices based on billing period
  const getPlanPrice = (plan) => {
    return yearly ? plan.yearlyPrice : plan.price
  }

  return (
    <div className="px-3">
      <section
        aria-labelledby="pricing-title"
        className="animate-slide-up-fade"
        style={{
          animationDuration: "600ms",
          animationFillMode: "backwards",
        }}
      >
        <Badge>Prijzen</Badge>
        <h1 className="mt-2 inline-block bg-gradient-to-br from-astral-700 to-astral-500 bg-clip-text py-2 text-4xl font-bold tracking-tighter text-transparent sm:text-6xl md:text-6xl dark:from-astral-400 dark:to-astral-300">
          Onze plannen groeien met je mee
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-gray-700 dark:text-gray-400">
          Wij bieden verschillende abonnementen aan die je helpen bij het winnen van overheidsopdrachten.
          Kies het abonnement dat het beste bij je budget past en laat het met je bedrijf meegroeien.
        </p>

        {/* Gratis zoekfunctie banner */}
        <div className="mt-6 bg-astral-50 p-4 rounded-lg border border-astral-200 dark:bg-astral-900/20 dark:border-astral-800">
          <p className="font-medium text-astral-800 dark:text-astral-200">
            <span className="underline decoration-2 decoration-astral-400">Nieuw</span>: Begin direct met onze <Link href="/search" className="font-bold underline">gratis zoekfunctie</Link> zonder account!
          </p>
        </div>
      </section>

      {/* Yearly/Monthly toggle */}
      <div className="mt-12 flex justify-center items-center space-x-3">
        <span className={cx(
          "text-sm font-medium",
          !yearly ? "text-gray-900 dark:text-white" : "text-gray-500 dark:text-gray-400"
        )}>
          Maandelijks
        </span>
        <Switch
          checked={yearly}
          onChange={() => setYearly(!yearly)}
          className="relative inline-flex h-6 w-11 items-center rounded-full"
        />
        <span className={cx(
          "text-sm font-medium flex items-center gap-2",
          yearly ? "text-gray-900 dark:text-white" : "text-gray-500 dark:text-gray-400"
        )}>
          Jaarlijks
          <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800 dark:bg-green-900/30 dark:text-green-300">
            15% korting
          </span>
        </span>
      </div>

      <section
        id="pricing-overview"
        className="mt-12 animate-slide-up-fade"
        aria-labelledby="pricing-overview"
        style={{
          animationDuration: "600ms",
          animationDelay: "200ms",
          animationFillMode: "backwards",
        }}
      >
        <div className="grid grid-cols-1 gap-x-14 gap-y-8 lg:grid-cols-3">
          {plans.map((plan, planIdx) => (
            <div key={planIdx} className="mt-6">
              {plan.isRecommended ? (
                <div className="flex h-4 items-center">
                  <div className="relative w-full">
                    <div
                      className="absolute inset-0 flex items-center"
                      aria-hidden="true"
                    >
                      <div className="w-full border-t border-astral-600 dark:border-astral-400" />
                    </div>
                    <div className="relative flex justify-center">
                      <span className="bg-white px-3 text-xs font-medium text-astral-600 dark:bg-gray-950 dark:text-astral-400">
                        Meest gekozen
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex h-4 items-center">
                  <div className="h-px w-full bg-gray-200 dark:bg-gray-800" />
                </div>
              )}
              <div className="mx-auto max-w-md">
                <h2 className="mt-6 text-sm font-semibold text-gray-900 dark:text-gray-50">
                  {plan.name}
                </h2>
                <div className="mt-3 flex items-center gap-x-3">
                  <span className="text-5xl font-semibold tabular-nums text-gray-900 dark:text-gray-50">
                    {getPlanPrice(plan)}
                  </span>
                  {!plan.isCustom && (
                    <div className="text-xs text-gray-600 dark:text-gray-400">
                      per {yearly ? "maand, jaarlijks betaald" : "maand"} <br /> excl. BTW
                    </div>
                  )}
                </div>
                <div className="mt-6 flex flex-col justify-between">
                  <p className="text-sm leading-6 text-gray-600 dark:text-gray-400">
                    {plan.description}
                  </p>
                  <div className="mt-6">
                    {plan.isCustom ? (
                      <Button variant="secondary" asChild className="group">
                        <Link href={plan.buttonLink}>
                          {plan.buttonText}
                          <ArrowAnimated />
                        </Link>
                      </Button>
                    ) : plan.isRecommended ? (
                      <Button asChild className="group">
                        <Link href={plan.buttonLink}>
                          {plan.buttonText}
                          <ArrowAnimated />
                        </Link>
                      </Button>
                    ) : (
                      <Button variant="secondary" asChild className="group">
                        <Link href={plan.buttonLink}>
                          {plan.buttonText}
                          <ArrowAnimated />
                        </Link>
                      </Button>
                    )}
                  </div>
                </div>
                <ul
                  role="list"
                  className="mt-8 text-sm text-gray-700 dark:text-gray-400"
                >
                  {plan.capacity.map((feature, index) => (
                    <li
                      key={feature}
                      className="flex items-center gap-x-3 py-1.5"
                    >
                      {index === 0 && (
                        <RiSearchLine
                          className="size-4 shrink-0 text-gray-500"
                          aria-hidden="true"
                        />
                      )}
                      {index === 1 && (
                        <RiNotificationLine
                          className="size-4 shrink-0 text-gray-500"
                          aria-hidden="true"
                        />
                      )}
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <ul
                  role="list"
                  className="mt-4 text-sm text-gray-700 dark:text-gray-400"
                >
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-x-3 py-1.5"
                    >
                      <RiCheckLine
                        className="size-4 shrink-0 text-astral-600 dark:text-astral-400"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* plan details (xs-lg)*/}
      <section
        id="pricing-details"
        className="mt-20 sm:mt-36"
        aria-labelledby="pricing-details"
      >
        <div className="mx-auto space-y-8 sm:max-w-md lg:hidden">
          {plans.map((plan) => (
            <div key={plan.name}>
              <div className="rounded-xl bg-gray-400/5 p-6 ring-1 ring-inset ring-gray-200 dark:ring-gray-800">
                <h2
                  id={plan.name}
                  className="text-base font-semibold leading-6 text-gray-900 dark:text-gray-50"
                >
                  {plan.name}
                </h2>
                <p className="text-sm font-normal text-gray-600 dark:text-gray-400">
                  {yearly ? plan.yearlyPrice : plan.price} {!plan.isCustom && (yearly ? " / maand (jaarlijks)" : " / per maand")}
                </p>
              </div>
              <ul
                role="list"
                className="mt-10 space-y-10 text-sm leading-6 text-gray-900 dark:text-gray-50"
              >
                {sections.map((section) => (
                  <li key={section.name}>
                    <h3 className="font-semibold">{section.name}</h3>
                    <ul
                      role="list"
                      className="mt-2 divide-y divide-gray-200 dark:divide-gray-800"
                    >
                      {section.features.map((feature) =>
                        feature.plans[plan.name] ? (
                          <li
                            key={feature.name}
                            className="flex gap-x-3 py-2.5"
                          >
                            <RiCheckLine
                              className="size-5 flex-none text-astral-600 dark:text-astral-400"
                              aria-hidden="true"
                            />
                            <span>
                              {feature.name}{" "}
                              {typeof feature.plans[plan.name] === "string" ? (
                                <span className="text-sm leading-6 text-gray-600 dark:text-gray-400">
                                  ({feature.plans[plan.name]})
                                </span>
                              ) : null}
                            </span>
                          </li>
                        ) : null,
                      )}
                    </ul>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* plan details (lg+) */}
      <section className="mx-auto mt-20">
        <div className="mt-20 hidden sm:mt-28 lg:block">
          <div className="relative">
            <div className="sticky top-0 z-20 h-28 w-full bg-white dark:bg-gray-950" />
            <table className="w-full table-fixed border-separate border-spacing-0 text-left">
              <caption className="sr-only">Vergelijking van abonnementen</caption>
              <colgroup>
                <col className="w-2/5" />
                <col className="w-1/5" />
                <col className="w-1/5" />
                <col className="w-1/5" />
              </colgroup>
              <thead className="sticky top-28">
                <tr>
                  <th
                    scope="col"
                    className="border-b border-gray-100 bg-white pb-8 dark:border-gray-800 dark:bg-gray-950"
                  >
                    <div className="font-semibold leading-7 text-gray-900 dark:text-gray-50">
                      Vergelijk abonnementen
                    </div>
                    <div className="text-sm font-normal text-gray-600 dark:text-gray-400">
                      Prijs per {yearly ? "maand (jaarlijks betaald)" : "maand"} (excl. BTW)
                    </div>
                  </th>
                  {plans.map((plan) => (
                    <th
                      key={plan.name}
                      scope="col"
                      className="border-b border-gray-100 bg-white px-6 pb-8 lg:px-8 dark:border-gray-800 dark:bg-gray-950"
                    >
                      <div
                        className={cx(
                          plan.isRecommended
                            ? "text-astral-600 dark:text-astral-400"
                            : "text-gray-900 dark:text-gray-50",
                          "font-semibold leading-7",
                        )}
                      >
                        {plan.name}
                      </div>
                      <div className="text-sm font-normal text-gray-600 dark:text-gray-400">
                        {yearly ? plan.yearlyPrice : plan.price}
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {sections.map((section, sectionIdx) => (
                  <Fragment key={section.name}>
                    <tr>
                      <th
                        scope="colgroup"
                        colSpan={4}
                        className={cx(
                          sectionIdx === 0 ? "pt-14" : "pt-10",
                          "border-b border-gray-100 pb-4 text-base font-semibold leading-6 text-gray-900 dark:border-gray-800 dark:text-gray-50",
                        )}
                      >
                        {section.name}
                      </th>
                    </tr>
                    {section.features.map((feature) => (
                      <tr
                        key={feature.name}
                        className="transition hover:bg-astral-50/30 dark:hover:bg-astral-800/5"
                      >
                        <th
                          scope="row"
                          className="flex items-center gap-2 border-b border-gray-100 py-4 text-sm font-normal leading-6 text-gray-900 dark:border-gray-800 dark:text-gray-50"
                        >
                          <span>{feature.name}</span>
                          {feature.tooltip ? (
                            <Tooltip side="right" content={feature.tooltip}>
                              <RiInformationLine
                                className="size-4 shrink-0 text-gray-700 dark:text-gray-400"
                                aria-hidden="true"
                              />
                            </Tooltip>
                          ) : null}
                        </th>
                        {plans.map((plan) => (
                          <td
                            key={plan.name}
                            className="border-b border-gray-100 px-6 py-4 lg:px-8 dark:border-gray-800"
                          >
                            {typeof feature.plans[plan.name] === "string" ? (
                              <div className="text-sm leading-6 text-gray-600 dark:text-gray-400">
                                {feature.plans[plan.name]}
                              </div>
                            ) : (
                              <>
                                {feature.plans[plan.name] === true ? (
                                  <RiCheckLine
                                    className="h-5 w-5 text-astral-600 dark:text-astral-400"
                                    aria-hidden="true"
                                  />
                                ) : (
                                  <RiSubtractLine
                                    className="h-5 w-5 text-gray-400 dark:text-gray-600"
                                    aria-hidden="true"
                                  />
                                )}

                                <span className="sr-only">
                                  {feature.plans[plan.name] === true
                                    ? "Inbegrepen"
                                    : "Niet inbegrepen"}{" "}
                                  in {plan.name}
                                </span>
                              </>
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </Fragment>
                ))}
                <tr>
                  <th
                    scope="row"
                    className="pt-6 text-sm font-normal leading-6 text-gray-900 dark:text-gray-50"
                  >
                    <span className="sr-only">Link om plan te activeren</span>
                  </th>
                  {plans.map((plan) => (
                    <td key={plan.name} className="px-6 pt-6 lg:px-8">
                      {plan.isCustom ? (
                        <Button
                          variant="light"
                          asChild
                          className="group bg-transparent px-0 text-base text-astral-600 hover:bg-transparent dark:bg-transparent dark:text-astral-400 dark:hover:bg-transparent"
                        >
                          <Link href={plan.buttonLink}>
                            {plan.buttonText}
                            <ArrowAnimated />
                          </Link>
                        </Button>
                      ) : plan.isRecommended ? (
                        <Button
                          variant="light"
                          asChild
                          className="group bg-transparent px-0 text-base text-astral-600 hover:bg-transparent dark:bg-transparent dark:text-astral-400 dark:hover:bg-transparent"
                        >
                          <Link href={plan.buttonLink}>
                            {plan.buttonText}
                            <ArrowAnimated />
                          </Link>
                        </Button>
                      ) : (
                        <Button
                          variant="light"
                          asChild
                          className="group bg-transparent px-0 text-base text-astral-600 hover:bg-transparent dark:bg-transparent dark:text-astral-400 dark:hover:bg-transparent"
                        >
                          <Link href={plan.buttonLink}>
                            {plan.buttonText}
                            <ArrowAnimated />
                          </Link>
                        </Button>
                      )}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Gratis zoekfunctie sectie */}
      <section className="mx-auto mt-24 max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="bg-astral-50 dark:bg-astral-900/20 rounded-xl p-8 border border-astral-200 dark:border-astral-800">
          <div className="text-center">
            <h2 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl dark:text-gray-50">
              Begin direct met zoeken – gratis en zonder account!
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-base text-gray-600 sm:mt-4 dark:text-gray-400">
              Ontdek publieke aanbestedingen zonder account! Start direct met zoeken en ervaar de kracht van ProcLogic.
            </p>
            <div className="mt-6">
              <Button asChild>
                <Link href="/search">
                  Probeer gratis zoeken
                  <ArrowAnimated />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Voordelen sectie */}
      <section className="mx-auto mt-24 max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl dark:text-gray-50">
            Waarom kiezen voor ProcLogic?
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-xl text-gray-500 sm:mt-4 dark:text-gray-400">
            Ons platform bespaart je kostbare tijd en vergroot je slaagkans bij overheidsopdrachten.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div className="pt-6">
            <div className="flow-root rounded-lg bg-gray-50 px-6 pb-8 dark:bg-gray-900">
              <div className="-mt-6">
                <div>
                  <span className="inline-flex items-center justify-center rounded-md bg-astral-600 p-3 shadow-lg dark:bg-astral-500">
                    <RiSearchLine className="h-6 w-6 text-white" aria-hidden="true" />
                  </span>
                </div>
                <h3 className="mt-8 text-lg font-medium tracking-tight text-gray-900 dark:text-gray-50">
                  Efficiënt zoeken
                </h3>
                <p className="mt-5 text-base text-gray-500 dark:text-gray-400">
                  Zeg vaarwel tegen urenlang handmatig zoeken naar relevante publieke aanbestedingen. Met onze technologie vind je direct de overheidsopdrachten die het beste bij je bedrijfsprofiel passen.
                </p>
              </div>
            </div>
          </div>
          <div className="pt-6">
            <div className="flow-root rounded-lg bg-gray-50 px-6 pb-8 dark:bg-gray-900">
              <div className="-mt-6">
                <div>
                  <span className="inline-flex items-center justify-center rounded-md bg-astral-600 p-3 shadow-lg dark:bg-astral-500">
                    <RiNotificationLine className="h-6 w-6 text-white" aria-hidden="true" />
                  </span>
                </div>
                <h3 className="mt-8 text-lg font-medium tracking-tight text-gray-900 dark:text-gray-50">
                  Blijf op de hoogte
                </h3>
                <p className="mt-5 text-base text-gray-500 dark:text-gray-400">
                  Ontvang automatisch updates over relevante aanbestedingen en mis nooit meer een kans om in te schrijven.
                </p>
              </div>
            </div>
          </div>
          <div className="pt-6">
            <div className="flow-root rounded-lg bg-gray-50 px-6 pb-8 dark:bg-gray-900">
              <div className="-mt-6">
                <div>
                  <span className="inline-flex items-center justify-center rounded-md bg-astral-600 p-3 shadow-lg dark:bg-astral-500">
                    <RiFileTextLine className="h-6 w-6 text-white" aria-hidden="true" />
                  </span>
                </div>
                <h3 className="mt-8 text-lg font-medium tracking-tight text-gray-900 dark:text-gray-50">
                  AI-gestuurd
                </h3>
                <p className="mt-5 text-base text-gray-500 dark:text-gray-400">
                  Haal de essentie uit lange en complexe aanbestedingsdocumenten met de kracht van onze AI-technologie.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}