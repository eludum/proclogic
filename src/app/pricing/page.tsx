"use client";
import { useState } from "react";
import { Button } from "@/components/Button";
import { Switch } from "@/components/Switch";
import { Tooltip } from "@/components/Tooltip";
import { Faqs } from "@/components/ui/Faqs";

import { cx } from "@/lib/utils";
import {
  RiCalendarLine,
  RiCheckLine,
  RiInformationLine,
  RiNotificationLine,
  RiSearchLine,
  RiSubtractLine,
  RiTimeLine
} from "@remixicon/react";
import Link from "next/link";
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
    name: "Starter",
    price: "€89",
    regularPrice: "€178",
    yearlyPrice: "€81",
    yearlyRegularPrice: "€162",
    description:
      "Voor bedrijven die regelmatig inschrijven op aanbestedingen.",
    capacity: ["Onbeperkt aantal gebruikers", "Direct starten"],
    features: [
      "Chat met Procy",
      "Aanbevelingen op maat",
      "AI-samenvatting van publicaties",
      "Geavanceerde zoekmachine",
      "Verlopende aanbestedingen bekijken",
    ],
    isRecommended: true,
    isCustom: false,
    ctaLink: "/contact",
    ctaText: "Ga door met Starter",
    priceid_monthly: "price_1RBOldABaZbvY9eV10z06R9u",
    priceid_yearly: "price_1RBOldABaZbvY9eV50sLUqke",
  },
  {
    name: "Team",
    price: "€189",
    regularPrice: "€378",
    yearlyPrice: "€170",
    yearlyRegularPrice: "€340",
    description:
      "Uitgebreide mogelijkheden voor teams die meerdere aanbestedingen volgen.",
    capacity: ["Onbeperkt aantal gebruikers", "Premium ondersteuning"],
    features: [
      "Alles uit Starter",
      "AI-samenvatting van alle bestanden",
      "Concurrentieanalyse",
      "Overzichtsbord",
      "Werkruimtes (binnenkort)",
    ],
    isRecommended: false,
    isCustom: false,
    ctaLink: "/contact",
    ctaText: "Ga door met Team",
    priceid_monthly: "price_1RBOldABaZbvY9eV3bL67Ilo",
    priceid_yearly: "price_1RBOldABaZbvY9eVKg26Nqmm",
  },
  {
    name: "Custom",
    price: "Op maat",
    regularPrice: "",
    yearlyPrice: "Op maat",
    yearlyRegularPrice: "",
    description:
      "Enterprise-oplossing voor grotere organisaties met specifieke wensen.",
    capacity: ["Onbeperkt aantal gebruikers", "Persoonlijke accountmanager"],
    features: [
      "Alles uit Team",
      "API-integratie",
      "Op maat ontwikkelde AI-modellen",
      "SLA-garanties",
      "Uitgebreide analysemogelijkheden",
    ],
    isRecommended: false,
    isCustom: true,
    ctaLink: "/contact",
    ctaText: "Contacteer sales",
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
    name: "Zoeken & weergave",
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
    name: "AI & intelligentie",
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
        name: "Updates via dashboard",
        tooltip: "Updates ontvangen over aangepaste aanbestedingen, nieuwe aanbevelingen en naderende deadlines.",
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
        plans: { "Starter": "€99 (optioneel)", "Team": "€99 (optioneel)", "Custom": "Aangepast" },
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
  const [yearly, setYearly] = useState(true);

  // Calculate prices based on billing period
  const getPlanPrice = (plan: Plan) => {
    return yearly ? plan.yearlyPrice : plan.price;
  };

  // Get regular price (for strike-through)
  const getRegularPrice = (plan: Plan) => {
    return yearly ? plan.yearlyRegularPrice : plan.regularPrice;
  };

  // Get the correct price ID based on the billing period
  const getPriceId = (plan: Plan) => {
    if (plan.isCustom) return null;
    return yearly ? plan.priceid_yearly : plan.priceid_monthly;
  };

  // Function to handle form submission - redirects to checkout with correct price ID
  const handleCheckout = async (plan: Plan) => {
    if (plan.isCustom) {
      // For custom plans, just navigate to contact page
      window.location.href = plan.ctaLink;
      return;
    }

    const priceId = getPriceId(plan);
    if (!priceId) return;

    try {
      const response = await fetch(`/api/checkout_sessions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          priceId: priceId,
        }),
      });

      if (response.redirected) {
        window.location.href = response.url;
      } else {
        const data = await response.json();
        console.error('Checkout error:', data.error);
        // Handle error - you might want to show a notification here
      }
    } catch (error) {
      console.error('Checkout error:', error);
      // Handle error
    }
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
          <h1 className="mt-2 inline-block bg-gradient-to-br from-astral-700 to-astral-500 bg-clip-text py-2 text-4xl font-bold tracking-tighter text-transparent sm:text-6xl md:text-6xl dark:from-astral-400 dark:to-astral-300">
            Onze plannen groeien met je mee
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-lg text-gray-700 dark:text-gray-400">
            Wij bieden verschillende abonnementen aan die je helpen bij het winnen van overheidsopdrachten.
            Kies het abonnement dat het beste bij je budget past en laat het met je bedrijf meegroeien.
          </p>
        </div>


        {/* Gratis zoekfunctie banner */}
        <div className="mt-3 bg-astral-50 p-4 rounded-lg border border-astral-200 dark:bg-astral-900/20 dark:border-astral-800">
          <p className="font-medium text-astral-800 dark:text-astral-200">
            <span className="underline decoration-2 decoration-astral-400">Nieuw</span>: Begin direct met onze <Link href="https://app.proclogic.be/search" className="font-bold underline">gratis zoekfunctie</Link> zonder account!
          </p>
        </div>


        {/* Early Bird Banner */}
        <div className="mt-6 bg-yellow-50 p-4 rounded-lg border border-yellow-200 dark:bg-yellow-900/20 dark:border-yellow-800">
          <p className="font-medium text-yellow-800 dark:text-yellow-200 flex items-center">
            <RiTimeLine className="w-5 h-5 mr-2" />
            <span><span className="font-bold">Early Bird Deal:</span> Profiteer nu van 50% korting op alle abonnementen. Beperkte tijd beschikbaar!</span>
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
            <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800 dark:bg-green-900/30 dark:text-green-300">
              10% korting
            </span>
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
        <div className="grid grid-cols-1 gap-x-14 gap-y-8 lg:grid-cols-3">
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

              <div className="mx-auto max-w-md flex flex-col h-full">
                <div className="flex-grow">
                  {/* Plan name */}
                  <h2 className="mt-6 text-sm font-semibold text-gray-900 dark:text-gray-50">
                    {plan.name}
                  </h2>

                  {/* Price display with early bird discount */}
                  <div className="mt-3 flex flex-col">
                    {!plan.isCustom && (
                      <div className="flex items-center gap-x-2 mb-1">
                        <span className="text-sm font-medium text-gray-500 dark:text-gray-400 line-through">
                          {getRegularPrice(plan)}
                        </span>
                        <span className="text-xs px-2 py-0.5 bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300 rounded-full">
                          50% korting
                        </span>
                      </div>
                    )}

                    {plan.isCustom && (
                      <div className="flex items-center gap-x-2 mb-1">
                        <span className="text-xs px-2 py-0.5 dark:bg-yellow-900/30 dark:text-yellow-300 rounded-full">
                          <br />
                        </span>
                      </div>
                    )}

                    <div className="flex items-center gap-x-3">
                      <span className="text-5xl font-semibold tabular-nums text-gray-900 dark:text-gray-50">
                        {getPlanPrice(plan)}
                      </span>
                      {!plan.isCustom && (
                        <div className="text-xs text-gray-600 dark:text-gray-400">
                          per {yearly ? "maand, jaarlijks betaald" : "maand, maandelijks betaald"} <br /> excl. BTW
                        </div>
                      )}
                    </div>
                  </div>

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

                {/* CTA Button - Updated for dynamic checkout */}
                <div className="mt-8">
                  {plan.isCustom ? (
                    <Button 
                      onClick={() => window.location.href = plan.ctaLink} 
                      className="w-full justify-center"
                    >
                      {plan.ctaText}
                    </Button>
                  ) : (
                    <Button
                      onClick={() => handleCheckout(plan)}
                      className="w-full justify-center"
                    >
                      {plan.ctaText}
                      </Button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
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
                {!plan.isCustom && (
                  <p className="text-sm font-normal text-gray-500 dark:text-gray-400 line-through">
                    {yearly ? plan.yearlyRegularPrice : plan.regularPrice} {yearly ? " / maand (jaarlijks)" : " / per maand"}
                  </p>
                )}
                <p className="text-sm font-normal text-gray-600 dark:text-gray-400 flex items-center gap-2">
                  {yearly ? plan.yearlyPrice : plan.price} {!plan.isCustom && (yearly ? " / maand (jaarlijks)" : " / per maand")}
                  {!plan.isCustom && (
                    <span className="text-xs px-2 py-0.5 bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300 rounded-full">
                      50% korting
                    </span>
                  )}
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
                      {!plan.isCustom && (
                        <div className="text-sm font-normal text-gray-500 dark:text-gray-400 line-through mb-1">
                          {yearly ? plan.yearlyRegularPrice : plan.regularPrice}
                        </div>
                      )}
                      <div className="flex items-center text-sm font-normal text-gray-600 dark:text-gray-400">
                        {yearly ? plan.yearlyPrice : plan.price}
                        {!plan.isCustom && (
                          <span className="ml-2 text-xs px-2 py-0.5 bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300 rounded-full">
                            50% korting
                          </span>
                        )}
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