"use client"
import { Badge } from "@/components/Badge"
import { Button } from "@/components/Button"
import { Tooltip } from "@/components/Tooltip"
import { ArrowAnimated } from "@/components/ui/ArrowAnimated"
import { Faqs } from "@/components/ui/Faqs"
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
import { Fragment } from "react"

interface Plan {
  name: string
  price: string
  description: string
  capacity: string[]
  features: string[]
  isStarter: boolean
  isRecommended: boolean
  buttonText: string
  buttonLink: string
  isComing?: boolean
}

const plans: Plan[] = [
  {
    name: "Gratis",
    price: "€0",
    description:
      "Direct toegang tot aanbestedingen zonder gedoe met proefversies.",
    capacity: ["Onbeperkt aantal gebruikers"],
    features: [
      "Zoeken op titel en beschrijving",
      "Bekijk actieve aanbestedingen",
      "Zie deadlines en sectoren",
      "1 document per aanbesteding",
    ],
    isStarter: true,
    isRecommended: false,
    buttonText: "Direct beginnen",
    buttonLink: "#",
  },
  {
    name: "Starter",
    price: "€89",
    description: "Voor bedrijven onder de nationale publicatiegrens van €143.000.",
    capacity: ["Onbeperkt aantal gebruikers", "7 dagen gratis proberen"],
    features: [
      "Alles uit Gratis",
      "Aanbevelingen op maat",
      "Volgen van publicaties",
      "Dagelijkse mails (max. 5 per week)",
      "AI-samenvatting van publicaties",
    ],
    isStarter: false,
    isRecommended: true,
    buttonText: "Start 7-daagse proefperiode",
    buttonLink: "#",
  },
  {
    name: "Team",
    price: "€149",
    description:
      "Uitgebreide mogelijkheden voor teams die meerdere aanbestedingen volgen.",
    capacity: ["Onbeperkt aantal gebruikers", "Prioriteit onboarding"],
    features: [
      "Alles uit Starter",
      "Verwerking van alle documenten",
      "AI-samenvatting van alle bestanden",
      "Werkruimtes voor interne documenten",
      "Concurrentieanalyse en rapportages",
    ],
    isStarter: false,
    isRecommended: false,
    buttonText: "Kom op de wachtlijst",
    buttonLink: "#",
    isComing: true,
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
        plans: { "Gratis": true, "Starter": true, "Team": true },
      },
      {
        name: "Bekijk actieve aanbestedingen",
        tooltip: "Zie alle aanbestedingen die momenteel actief zijn.",
        plans: { "Gratis": true, "Starter": true, "Team": true },
      },
      {
        name: "Documenten bekijken",
        tooltip: "Toegang tot de documenten die bij aanbestedingen worden geleverd.",
        plans: { "Gratis": "1 document", "Starter": "1 document", "Team": "Alle documenten" },
      },
      {
        name: "Deadlines en sectoren",
        tooltip: "Bekijk belangrijke deadlines en sectorcategorieën.",
        plans: { "Gratis": true, "Starter": true, "Team": true },
      },
    ],
  },
  {
    name: "AI & Intelligentie",
    features: [
      {
        name: "AI-samenvatting beschrijving",
        tooltip: "Laat AI de belangrijkste punten uit de beschrijving halen.",
        plans: { "Starter": true, "Team": true },
      },
      {
        name: "AI-samenvatting alle documenten",
        tooltip: "AI verwerkt en vat alle documenten samen voor een compleet overzicht.",
        plans: { "Team": true },
      },
      {
        name: "Aanbevelingen op maat",
        tooltip: "Krijg persoonlijke aanbevelingen die passen bij uw bedrijfsprofiel.",
        plans: { "Starter": true, "Team": true },
      },
      {
        name: "Concurrentieanalyse",
        tooltip: "Inzicht in wat concurrenten hebben gewonnen en voor welk bedrag.",
        plans: { "Team": true },
      },
    ],
  },
  {
    name: "Werkproces",
    features: [
      {
        name: "Updates via e-mail",
        tooltip: "Ontvang updates wanneer aanbestedingen worden aangepast.",
        plans: { "Starter": true, "Team": true },
      },
      {
        name: "Dagelijkse relevante publicaties",
        tooltip: "AI selecteert dagelijks de meest relevante aanbestedingen voor u.",
        plans: { "Starter": "Max. 5 per week", "Team": "Onbeperkt" },
      },
      {
        name: "Werkruimtes",
        tooltip: "Organiseer uw werk in aparte werkruimtes voor verschillende projecten.",
        plans: { "Team": true },
      },
      {
        name: "Interne documenten koppelen",
        tooltip: "Voeg interne documenten zoals prijslijsten toe aan aanbestedingen.",
        plans: { "Team": true },
      },
    ],
  },
  {
    name: "Ondersteuning",
    features: [
      {
        name: "Onboarding & training",
        plans: { "Starter": "€99 eenmalig (optioneel)", "Team": "€99 eenmalig (optioneel)" },
      },
      {
        name: "Gebruikers",
        plans: { "Gratis": "Onbeperkt", "Starter": "Onbeperkt", "Team": "Onbeperkt" },
      },
      {
        name: "Profielconfiguratie",
        plans: { "Starter": "Basis", "Team": "Geavanceerd" },
      },
    ],
  },
]

export default function Pricing() {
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
        <h1 className="mt-2 inline-block bg-gradient-to-br from-indigo-700 to-indigo-500 bg-clip-text py-2 text-4xl font-bold tracking-tighter text-transparent sm:text-6xl md:text-6xl dark:from-indigo-400 dark:to-indigo-300">
          Onze plannen groeien met u mee
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-gray-700 dark:text-gray-400">
          ProcLogic biedt verschillende abonnementen die uw team helpen aanbestedingen te winnen. Onze flexibele prijsmodellen zorgen ervoor dat u effectief kunt werken binnen uw budget.
        </p>
      </section>
      <section
        id="pricing-overview"
        className="mt-20 animate-slide-up-fade"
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
                      <div className="w-full border-t border-indigo-600 dark:border-indigo-400" />
                    </div>
                    <div className="relative flex justify-center">
                      <span className="bg-white px-3 text-xs font-medium text-indigo-600 dark:bg-gray-950 dark:text-indigo-400">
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
                    {plan.price}
                  </span>
                  {plan.price !== "€0" && (
                    <div className="text-xs text-gray-600 dark:text-gray-400">
                      per maand <br /> excl. BTW
                    </div>
                  )}
                </div>
                <div className="mt-6 flex flex-col justify-between">
                  <p className="text-sm leading-6 text-gray-600 dark:text-gray-400">
                    {plan.description}
                  </p>
                  <div className="mt-6">
                    {plan.isComing ? (
                      <Button variant="secondary" asChild className="group">
                        <Link href={plan.buttonLink}>
                          {plan.buttonText}
                          <ArrowAnimated />
                        </Link>
                      </Button>
                    ) : plan.isStarter ? (
                      <Button variant="secondary" asChild className="group">
                        <Link href={plan.buttonLink}>
                          {plan.buttonText}
                          <ArrowAnimated />
                        </Link>
                      </Button>
                    ) : (
                      <Button asChild className="group">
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
                        className="size-4 shrink-0 text-indigo-600 dark:text-indigo-400"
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
                  {plan.price} {plan.price !== "€0" && " / per maand"}
                </p>
                {plan.isComing && (
                  <span className="mt-2 inline-flex items-center rounded-full bg-yellow-50 px-2 py-1 text-xs font-medium text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300">
                    Binnenkort beschikbaar
                  </span>
                )}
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
                              className="size-5 flex-none text-indigo-600 dark:text-indigo-400"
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
                      Prijs per maand (excl. BTW)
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
                          !plan.isStarter
                            ? "text-indigo-600 dark:text-indigo-400"
                            : "text-gray-900 dark:text-gray-50",
                          "font-semibold leading-7",
                        )}
                      >
                        {plan.name}
                      </div>
                      <div className="text-sm font-normal text-gray-600 dark:text-gray-400">
                        {plan.price} {plan.price !== "€0" && " / per maand"}
                      </div>
                      {plan.isComing && (
                        <span className="mt-2 inline-flex items-center rounded-full bg-yellow-50 px-2 py-1 text-xs font-medium text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300">
                          Binnenkort beschikbaar
                        </span>
                      )}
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
                        className="transition hover:bg-indigo-50/30 dark:hover:bg-indigo-800/5"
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
                                    className="h-5 w-5 text-indigo-600 dark:text-indigo-400"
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
                      {plan.isComing ? (
                        <Button
                          variant="light"
                          asChild
                          className="group bg-transparent px-0 text-base text-indigo-600 hover:bg-transparent dark:bg-transparent dark:text-indigo-400 dark:hover:bg-transparent"
                        >
                          <Link href={plan.buttonLink}>
                            {plan.buttonText}
                            <ArrowAnimated />
                          </Link>
                        </Button>
                      ) : plan.isStarter ? (
                        <Button
                          variant="light"
                          asChild
                          className="group bg-transparent px-0 text-base hover:bg-transparent dark:bg-transparent dark:hover:bg-transparent"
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
                          className="group bg-transparent px-0 text-base text-indigo-600 hover:bg-transparent dark:bg-transparent dark:text-indigo-400 dark:hover:bg-transparent"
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

      {/* Voordelen sectie */}
      <section className="mx-auto mt-24 max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl dark:text-gray-50">
            Waarom kiezen voor ProcLogic?
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-xl text-gray-500 sm:mt-4 dark:text-gray-400">
            Onze oplossing bespaart u tijd en verhoogt uw slagingskans bij overheidsopdrachten.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div className="pt-6">
            <div className="flow-root rounded-lg bg-gray-50 px-6 pb-8 dark:bg-gray-900">
              <div className="-mt-6">
                <div>
                  <span className="inline-flex items-center justify-center rounded-md bg-indigo-600 p-3 shadow-lg dark:bg-indigo-500">
                    <RiSearchLine className="h-6 w-6 text-white" aria-hidden="true" />
                  </span>
                </div>
                <h3 className="mt-8 text-lg font-medium tracking-tight text-gray-900 dark:text-gray-50">
                  Efficiënt zoeken
                </h3>
                <p className="mt-5 text-base text-gray-500 dark:text-gray-400">
                  Vind snel de relevante aanbestedingen die aansluiten bij uw bedrijfsprofiel zonder uren te spenderen aan handmatig zoeken.
                </p>
              </div>
            </div>
          </div>
          <div className="pt-6">
            <div className="flow-root rounded-lg bg-gray-50 px-6 pb-8 dark:bg-gray-900">
              <div className="-mt-6">
                <div>
                  <span className="inline-flex items-center justify-center rounded-md bg-indigo-600 p-3 shadow-lg dark:bg-indigo-500">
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
                  <span className="inline-flex items-center justify-center rounded-md bg-indigo-600 p-3 shadow-lg dark:bg-indigo-500">
                    <RiFileTextLine className="h-6 w-6 text-white" aria-hidden="true" />
                  </span>
                </div>
                <h3 className="mt-8 text-lg font-medium tracking-tight text-gray-900 dark:text-gray-50">
                  AI-samenvattingen
                </h3>
                <p className="mt-5 text-base text-gray-500 dark:text-gray-400">
                  Lees complexe aanbestedingsdocumenten in een fractie van de tijd dankzij onze AI-technologie die de essentie eruit haalt.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Faqs />
    </div>
  )
}