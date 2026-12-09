import Code from "@/components/Code"
import { Bot, CreditCard, KeyRound, PlugZap, Server, ShieldCheck } from "lucide-react"
import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "ProcLogic voor AI-agents · MCP, OAuth en API",
  description:
    "Koppel Claude, ChatGPT of je eigen AI-agent aan alle Belgische aanbestedingen en gunningen. Inloggen via OAuth, accounts aanmaken via de API en betalen per gebruik. Open source.",
  alternates: { canonical: "/agents" },
}

const steps = [
  {
    icon: PlugZap,
    title: "Verbinden met OAuth",
    text: "Plak de MCP-URL in Claude, ChatGPT, Cursor of je eigen agent. De agent vindt zelf waar hij moet aanmelden. Jij logt één keer in en geeft toestemming. Er is geen sleutel om over te tikken.",
  },
  {
    icon: KeyRound,
    title: "Account via de API",
    text: "Na de toestemming maakt de agent met één API-call je bedrijfsprofiel en een eigen API-sleutel aan. Partners en wederverkopers maken accounts aan met een beheerderssleutel.",
  },
  {
    icon: CreditCard,
    title: "Betalen per gebruik",
    text: "Elke maand gratis: 1.000 API-calls, 250 MCP-tools en 25 AI-antwoorden. Daarna €0,002, €0,01 en €0,08 per stuk, live geteld. De agent vraagt zelf een betaallink aan; jij betaalt en hij werkt verder.",
  },
]

const tools = [
  ["search_publications", "Lopende aanbestedingen zoeken op tekst, CPV, regio en deadline"],
  ["search_awards", "Gegunde opdrachten: wie won, voor hoeveel, bij welke koper"],
  ["award_market_stats", "Marktwaarde en spreiding per sector, regio of periode"],
  ["find_similar_awards", "Vergelijkbare gunningen voor een opdracht die je bekijkt"],
  ["get_organisation_profile", "Profiel van een aanbestedende dienst of concurrent"],
  ["publications_with_upcoming_deadlines", "Wat er binnenkort sluit in jouw sector"],
]

const mcpConfig = `claude mcp add --transport http proclogic https://api.proclogic.be/mcp`

const curlExample = `# 1. De agent heeft een OAuth-token van de gebruiker en maakt het account aan
curl -X POST https://api.proclogic.be/provisioning/signup \\
  -H "Authorization: Bearer $OAUTH_TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{"company_name": "Bouwbedrijf Peeters", "vat_number": "BE0123456789",
       "summary_activities": "wegenwerken en riolering in Oost-Vlaanderen"}'
# -> { "api_key": { "secret": "plk_..." }, "mcp_url": "https://api.proclogic.be/mcp", ... }

# 2. Vanaf nu werkt de agent zelfstandig met zijn eigen sleutel
curl https://api.proclogic.be/publications/?search_term=riolering \\
  -H "Authorization: Bearer plk_..."

# 3. Een betaallink aanvragen voor het pay-per-use plan
curl -X POST https://api.proclogic.be/billing/checkout \\
  -H "Authorization: Bearer plk_..." -d '{"plan": "agent"}'`

const comparison: [string, string, string][] = [
  ["MCP-server en REST-API", "Inbegrepen", "Inbegrepen"],
  ["OAuth-login voor agents", "Zelf koppelen aan je eigen Clerk", "Werkt meteen"],
  ["Accounts aanmaken via de API", "Inbegrepen, zelf beheren", "Inbegrepen, wij beheren"],
  ["Live gebruiksmeting", "Lokaal, zichtbaar via /billing/usage", "Lokaal en live naar facturatie"],
  ["Facturatie per gebruik", "Optioneel, met je eigen Stripe", "Geregeld"],
  ["De ProcLogic-databank (verrijkt, gelinkt en gemodelleerd)", "Zelf opbouwen met de open-source scraper", "Inbegrepen"],
  ["Prijs", "Gratis", "€79 per maand, agentgebruik inbegrepen"],
]

export default function AgentsPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-3 pt-32 pb-20">
      <section className="text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-astral-50 px-4 py-1.5 text-sm font-medium text-astral-700 ring-1 ring-inset ring-astral-700/10 dark:bg-astral-900/30 dark:text-astral-300 dark:ring-astral-300/20">
          <Bot className="h-4 w-4" /> Nieuw: klaar voor AI-agents
        </span>
        <h1 className="mt-6 inline-block bg-gradient-to-br from-astral-700 to-astral-500 bg-clip-text py-2 text-4xl font-bold tracking-tighter text-transparent sm:text-6xl dark:from-astral-400 dark:to-astral-300">
          Je AI-agent kent nu elke overheidsopdracht
        </h1>
        <p className="mx-auto mt-6 max-w-3xl text-lg text-gray-700 dark:text-gray-300">
          ProcLogic geeft Claude, ChatGPT of je eigen agent toegang tot alle Belgische
          aanbestedingen en gunningen. Je agent zoekt zelf opdrachten, vergelijkt
          gunningsprijzen en volgt concurrenten op. Aanmelden, een account aanmaken en
          betalen gaan ook via de API, dus niemand hoeft een formulier in te vullen.
        </p>
        <div className="mx-auto mt-10 max-w-3xl text-left">
          <Code code={mcpConfig} lang="bash" copy />
          <p className="mt-3 text-center text-sm text-gray-500 dark:text-gray-400">
            Of voeg <span className="font-mono">https://api.proclogic.be/mcp</span> toe als
            connector in ChatGPT, Cursor of een andere MCP-client.
          </p>
        </div>
      </section>

      <section className="mt-24 grid grid-cols-1 gap-8 md:grid-cols-3">
        {steps.map((step, i) => (
          <div
            key={step.title}
            className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-astral-100 text-astral-600 dark:bg-astral-900/50 dark:text-astral-400">
                <step.icon className="h-6 w-6" />
              </div>
              <span className="text-sm font-medium text-gray-500">Stap {i + 1}</span>
            </div>
            <h2 className="mt-5 text-xl font-semibold text-gray-900 dark:text-gray-50">
              {step.title}
            </h2>
            <p className="mt-2 text-gray-600 dark:text-gray-400">{step.text}</p>
          </div>
        ))}
      </section>

      <section className="mt-24">
        <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-50">
          Van niets tot een betalende integratie, in drie calls
        </h2>
        <p className="mt-4 max-w-3xl text-gray-600 dark:text-gray-400">
          Agents vinden alles via de standaard discovery-documenten:{" "}
          <span className="font-mono text-sm">/.well-known/oauth-protected-resource</span> en{" "}
          <span className="font-mono text-sm">/.well-known/agent.json</span>. Elk antwoord
          zonder geldige token verwijst ernaar.
        </p>
        <div className="mt-8">
          <Code code={curlExample} lang="bash" copy />
        </div>
      </section>

      <section className="mt-24">
        <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-50">
          Wat je agent kan opvragen
        </h2>
        <p className="mt-4 max-w-3xl text-gray-600 dark:text-gray-400">
          Dezelfde tools die Procy zelf gebruikt. Elk resultaat bevat een link naar de echte
          publicatie of gunning, zodat je agent bronnen vermeldt in plaats van te gokken.
        </p>
        <dl className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {tools.map(([name, text]) => (
            <div
              key={name}
              className="rounded-lg border border-gray-200 p-4 dark:border-gray-800"
            >
              <dt className="font-mono text-sm text-astral-700 dark:text-astral-400">{name}</dt>
              <dd className="mt-1 text-sm text-gray-600 dark:text-gray-400">{text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-24">
        <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-50">
          Open source, of wij regelen het
        </h2>
        <p className="mt-4 max-w-3xl text-gray-600 dark:text-gray-400">
          Alles op deze pagina zit in de open-source code (MIT-licentie). Bij self-hosting
          koppel je het zelf aan je eigen login en facturatie. Bij Managed werkt het
          meteen: OAuth staat aan, accounts maken we voor je aan en de facturatie per
          gebruik is geregeld.
        </p>
        <div className="mt-8 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-800">
                <th className="py-3 pr-4 font-medium text-gray-900 dark:text-gray-50"></th>
                <th className="py-3 pr-4 font-medium text-gray-900 dark:text-gray-50">
                  <span className="inline-flex items-center gap-2">
                    <Server className="h-4 w-4" /> Self-hosted
                  </span>
                </th>
                <th className="py-3 font-medium text-astral-700 dark:text-astral-400">
                  <span className="inline-flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4" /> Managed
                  </span>
                </th>
              </tr>
            </thead>
            <tbody>
              {comparison.map(([feature, self, managed]) => (
                <tr key={feature} className="border-b border-gray-100 dark:border-gray-900">
                  <td className="py-3 pr-4 text-gray-900 dark:text-gray-200">{feature}</td>
                  <td className="py-3 pr-4 text-gray-600 dark:text-gray-400">{self}</td>
                  <td className="py-3 text-gray-600 dark:text-gray-400">{managed}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/pricing"
            className="rounded-md bg-astral-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-astral-700"
          >
            Bekijk Managed
          </Link>
          <Link
            href="https://github.com/eludum/proclogic_api#agent-access"
            className="rounded-md px-5 py-2.5 text-sm font-semibold text-gray-900 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 dark:text-gray-50 dark:ring-gray-700 dark:hover:bg-gray-900"
          >
            Documentatie op GitHub
          </Link>
        </div>
      </section>
    </main>
  )
}
