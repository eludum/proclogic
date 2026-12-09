"use client";
import { Button } from "@/components/Button";
import { Switch } from "@/components/Switch";
import { Tooltip } from "@/components/Tooltip";
import { Faqs } from "@/components/ui/Faqs";
import { useState } from "react";

import { cx } from "@/lib/utils";
import {
  RiCalendarLine,
  RiCheckLine,
  RiInformationLine,
  RiNotificationLine,
  RiSearchLine,
  RiSubtractLine
} from "@remixicon/react";
import { Fragment } from "react";

interface Plan {
  name: string;
  price: string;
  regularPrice: string;
  yearlyPrice: string;
  yearlyRegularPrice: string;
  description: string;
  capacity: string[];
  features: string[];
  isRecommended: boolean;
  isCustom: boolean;
  ctaText: string;
  ctaLink: string;
  priceid_monthly?: string;
  priceid_yearly?: string;
}

const plans: Plan[] = [
  {
    name: "Self-hosted",
    price: "Gratis",
    regularPrice: "",
    yearlyPrice: "Gratis",
    yearlyRegularPrice: "",
    description:
      "Host ProcLogic zelf op je eigen infrastructuur. Volledige controle en transparantie.",
    capacity: ["Open-source software", "Volledig gratis"],
    features: [
      "Alle features inbegrepen",
      "Geen limieten of restricties",
      "Volledige toegang tot broncode",
      "Zelf te hosten op eigen servers",
      "API en MCP-server voor AI-agents",
      "Community support via GitHub",
    ],
    isRecommended: false,
    isCustom: false,
    ctaLink: "https://github.com/eludum/proclogic_api",
    ctaText: "Bekijk op GitHub",
  },
  {
    name: "Managed",
    price: "€79",
    regularPrice: "",
    yearlyPrice: "€790",
    yearlyRegularPrice: "",
    description:
      "Volledig beheerde cloud oplossing. Direct aan de slag zonder technische setup.",
    capacity: ["Onbeperkt aantal gebruikers", "Premium support"],
    features: [
      "Alle features inbegrepen",
      "Geen limieten of restricties",
      "Automatische updates",
      "Gehost en beheerd door ons",
      "AI-agents verbinden met OAuth, zonder setup",
      "Agentgebruik inbegrepen, zonder meter",
      "Accounts aanmaken via de API",
      "Premium ondersteuning",
    ],
    isRecommended: true,
    isCustom: false,
    ctaLink: "/contact",
    ctaText: "Start met Managed",
    priceid_monthly: "price_1UkhLqABaZbvY9eVXKS4PPd4",
    priceid_yearly: "price_1UkhLqABaZbvY9eVEVKPYkcv",
  },
];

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
    name: "Functionaliteiten",
    features: [
      {
        name: "Zoeken op titel en beschrijving",
        tooltip: "Doorzoek aanbestedingen op relevante trefwoorden en beschrijvingen.",
        plans: { "Self-hosted": true, "Managed": true },
      },
      {
        name: "Bekijk actieve aanbestedingen",
        tooltip: "Zie alle aanbestedingen die momenteel actief zijn.",
        plans: { "Self-hosted": true, "Managed": true },
      },
      {
        name: "Documenten bekijken",
        tooltip: "Toegang tot de documenten die bij aanbestedingen worden geleverd.",
        plans: { "Self-hosted": "Onbeperkt", "Managed": "Onbeperkt" },
      },
      {
        name: "AI samenvatting beschrijving",
        tooltip: "Laat AI de belangrijkste punten uit de beschrijving halen.",
        plans: { "Self-hosted": true, "Managed": true },
      },
      {
        name: "AI samenvatting alle documenten",
        tooltip: "AI verwerkt en vat alle documenten samen voor een compleet overzicht.",
        plans: { "Self-hosted": true, "Managed": true },
      },
      {
        name: "Aanbevelingen op maat",
        tooltip: "Krijg persoonlijke aanbevelingen die passen bij uw bedrijfsprofiel.",
        plans: { "Self-hosted": true, "Managed": true },
      },
      {
        name: "Concurrentieanalyse",
        tooltip: "Inzicht in wat concurrenten hebben gewonnen en voor welk bedrag.",
        plans: { "Self-hosted": true, "Managed": true },
      },
      {
        name: "API-integratie",
        tooltip: "Volledige toegang tot de API voor custom integraties.",
        plans: { "Self-hosted": true, "Managed": true },
      },
    ],
  },
  {
    name: "AI-agents & API",
    features: [
      {
        name: "MCP-server voor Claude, ChatGPT en andere agents",
        tooltip: "Je agent doorzoekt aanbestedingen en gunningen met dezelfde tools als Procy.",
        plans: { "Self-hosted": true, "Managed": true },
      },
      {
        name: "Inloggen via OAuth",
        tooltip: "De agent vindt zelf waar hij moet aanmelden. Jij geeft één keer toestemming.",
        plans: { "Self-hosted": "Zelf te configureren", "Managed": "Werkt meteen" },
      },
      {
        name: "Accounts aanmaken via de API",
        tooltip: "Een agent of partner maakt een bedrijfsprofiel en API-sleutel aan met één call.",
        plans: { "Self-hosted": "Zelf te beheren", "Managed": "Door ons beheerd" },
      },
      {
        name: "Live gebruiksmeting",
        tooltip: "Elke API-call, MCP-tool en elk AI-antwoord van een agent wordt geteld.",
        plans: { "Self-hosted": true, "Managed": true },
      },
      {
        name: "Betalen per gebruik",
        tooltip: "Gebruik door agents wordt live doorgegeven aan de facturatie.",
        plans: { "Self-hosted": "Met je eigen Stripe", "Managed": "Geregeld" },
      },
    ],
  },
  {
    name: "Hosting & Beheer",
    features: [
      {
        name: "Hosting locatie",
        plans: { "Self-hosted": "Eigen servers", "Managed": "Beheerd voor u" },
      },
      {
        name: "Automatische updates",
        plans: { "Self-hosted": "Handmatig", "Managed": "Automatisch" },
      },
      {
        name: "Back-ups",
        plans: { "Self-hosted": "Zelf te configureren", "Managed": "Dagelijks automatisch" },
      },
    ],
  },
  {
    name: "Ondersteuning",
    features: [
      {
        name: "Community support",
        tooltip: "Hulp via GitHub issues en discussies.",
        plans: { "Self-hosted": true, "Managed": true },
      },
      {
        name: "Technische ondersteuning",
        tooltip: "Direct contact met ons team via email.",
        plans: { "Self-hosted": "Best effort basis", "Managed": "Premium ondersteuning" },
      },
      {
        name: "Onboarding & training",
        plans: { "Self-hosted": "Via documentatie", "Managed": "Persoonlijk" },
      },
      {
        name: "Gebruikers",
        plans: { "Self-hosted": "Onbeperkt", "Managed": "Onbeperkt" },
      },
    ],
  },
]

export default function Pricing() {
  const [yearly, setYearly] = useState(true);

  // Calculate prices based on billing period
  const getPlanPrice = (plan: Plan) => {
    return yearly ? plan.yearlyPrice : plan.price;
  };

  // Get the correct price ID based on the billing period
  const getPriceId = (plan: Plan) => {
    if (plan.isCustom) return null;
    return yearly ? plan.priceid_yearly : plan.priceid_monthly;
  };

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
        <div className="text-center">
          <p className="mt-6 max-w-2xl mx-auto text-lg text-gray-700 dark:text-gray-400">
            ProcLogic is volledig open-source. Host het zelf of gebruik onze managed service.
            Geen verborgen kosten, geen limieten, volledige transparantie.
          </p>
        </div>

      </section>

      {/* Yearly/Monthly toggle */}
      <section
        aria-labelledby="switch"
        className="animate-slide-up-fade"
        style={{
          animationDuration: "600ms",
          animationFillMode: "backwards",
        }}
      >
        <div className="mt-12 flex justify-center items-center space-x-3">
          <button
            onClick={() => setYearly(false)}
            className={cx(
              "text-sm font-medium focus:outline-none",
              !yearly ? "text-gray-900 dark:text-white" : "text-gray-500 dark:text-gray-400"
            )}
          >
            Maandelijks
          </button>
          <Switch
            checked={yearly}
            onCheckedChange={(checked) => setYearly(checked)}
            className={cx(
              yearly
                ? "bg-astral-600 dark:bg-astral-500"
                : "bg-gray-200 dark:bg-gray-700"
            )}
          />
          <button
            onClick={() => setYearly(true)}
            className={cx(
              "text-sm font-medium flex items-center gap-2 focus:outline-none",
              yearly ? "text-gray-900 dark:text-white" : "text-gray-500 dark:text-gray-400"
            )}
          >
            Jaarlijks
          </button>
        </div>
      </section>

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
        <div className="grid grid-cols-1 gap-x-14 gap-y-8 lg:grid-cols-2 max-w-4xl mx-auto">
          {plans.map((plan, planIdx) => (
            <div key={planIdx} className="mt-6 flex flex-col h-full">
              {/* Plan header with recommended banner */}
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
                        Direct starten
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex h-4 items-center">
                  <div className="h-px w-full bg-gray-200 dark:bg-gray-800" />
                </div>
              )}

              <div className="mx-auto max-w-md flex flex-col h-full w-full">
                <div className="flex-grow">
                  {/* Plan name */}
                  <h2 className="mt-6 text-sm font-semibold text-gray-900 dark:text-gray-50">
                    {plan.name}
                  </h2>

                  {/* Price display */}
                  <div className="mt-3 flex flex-col">
                    <div className="flex items-center gap-x-3">
                      <span className="text-5xl font-semibold tabular-nums text-gray-900 dark:text-gray-50">
                        {getPlanPrice(plan)}
                      </span>
                      {plan.name === "Managed" && (
                        <div className="text-xs text-gray-600 dark:text-gray-400">
                          {yearly ? "per jaar" : "per maand"} <br /> excl. BTW
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Plan description */}
                  <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">
                    {plan.description}
                  </p>

                  {/* Plan features */}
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
                {/* CTA Button */}
                <div className="mt-8">
                  {plan.name === "Self-hosted" ? (
                    <Button
                      onClick={() => window.open(plan.ctaLink, "_blank")}
                      className="w-full justify-center"
                    >
                      {plan.ctaText}
                    </Button>
                  ) : (
                    <form action="/api/checkout_sessions" method="POST">
                      <input type="hidden" name="priceId" value={getPriceId(plan) || ''} />
                      <Button
                        type="submit"
                        role="link"
                        className="w-full justify-center"
                      >
                        {plan.ctaText}
                      </Button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>


      {/* Pay per use for AI agents */}
      <section
        id="agent-pricing"
        aria-labelledby="agent-pricing-title"
        className="mx-auto mt-20 max-w-4xl rounded-xl bg-gray-400/5 p-6 ring-1 ring-inset ring-gray-200 sm:p-8 dark:ring-gray-800"
      >
        <h2
          id="agent-pricing-title"
          className="text-lg font-semibold text-gray-900 dark:text-gray-50"
        >
          Alleen een AI-agent? Betaal per gebruik
        </h2>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
          Geen abonnement en geen vaste kost. Je agent maakt zelf een account aan en
          krijgt elke maand een gratis tegoed. Daarna betaal je enkel wat hij gebruikt.
          Bij Managed is agentgebruik inbegrepen.
        </p>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-800">
                <th className="py-2 pr-4 font-medium text-gray-900 dark:text-gray-50">Gebruik</th>
                <th className="py-2 pr-4 font-medium text-gray-900 dark:text-gray-50">Gratis per maand</th>
                <th className="py-2 font-medium text-gray-900 dark:text-gray-50">Daarna, excl. BTW</th>
              </tr>
            </thead>
            <tbody className="text-gray-700 dark:text-gray-300">
              <tr className="border-b border-gray-100 dark:border-gray-900">
                <td className="py-2 pr-4">API-call</td>
                <td className="py-2 pr-4 tabular-nums">1.000</td>
                <td className="py-2 tabular-nums">€0,002 per call</td>
              </tr>
              <tr className="border-b border-gray-100 dark:border-gray-900">
                <td className="py-2 pr-4">MCP-tool (zoeken, gunningen, statistieken)</td>
                <td className="py-2 pr-4 tabular-nums">250</td>
                <td className="py-2 tabular-nums">€0,01 per call</td>
              </tr>
              <tr>
                <td className="py-2 pr-4">AI-antwoord van Procy</td>
                <td className="py-2 pr-4 tabular-nums">25</td>
                <td className="py-2 tabular-nums">€0,08 per antwoord</td>
              </tr>
            </tbody>
          </table>
        </div>
        <a
          href="/agents"
          className="mt-6 inline-block text-sm font-medium text-astral-600 hover:text-astral-700 dark:text-astral-400"
        >
          Zo koppel je je agent →
        </a>
      </section>

      {/* plan details (xs-lg)*/}
      <section
        id="pricing-details"
        className="mt-10 sm:mt-10"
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
                <p className="text-sm font-normal text-gray-600 dark:text-gray-400 flex items-center gap-2">
                  {yearly ? plan.yearlyPrice : plan.price} {plan.name === "Managed" && (yearly ? " / per jaar" : " / per maand")}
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
                <col className="w-1/2" />
                <col className="w-1/4" />
                <col className="w-1/4" />
              </colgroup>
              <thead className="sticky top-28">
                <tr>
                  <th
                    scope="col"
                    className="border-b border-gray-100 bg-white pb-8 dark:border-gray-800 dark:bg-gray-950"
                  >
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
                      <div className="flex items-center text-sm font-normal text-gray-600 dark:text-gray-400">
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
                        colSpan={3}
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
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Demo Call-to-Action */}
      <section className="mx-auto mt-15 max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="bg-indigo-50 dark:bg-indigo-900/20 rounded-xl p-8 border border-indigo-200 dark:border-indigo-800">
          <div className="flex flex-col items-center text-center">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl dark:text-gray-50">
                Wil je een persoonlijke demo?
              </h2>
              <p className="mt-3 text-base text-gray-600 sm:mt-4 dark:text-gray-400">
                Onze productexperts laten je graag zien hoe ProcLogic je werk eenvoudiger kan maken.
                Plan een 30-minuten durende demo in, afgestemd op je behoeften.
              </p>
              <div className="mt-8 flex justify-center">
                <Button variant="primary" className="flex gap-2 items-center justify-center" onClick={() => window.open("https://calendly.com/koselogic-info/30min", "_blank")}>
                  <RiCalendarLine className="h-5 w-5" />
                  <span>Demo inplannen</span>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* FAQ Section */}
      <Faqs />
    </div>
  )
}
