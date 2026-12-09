import { RiChatSmile2Line } from '@remixicon/react'
import { Bot, CalendarClock, FileCheck, Search, Code2 } from 'lucide-react'


const features = [
  {
    icon: Search,
    title: "Slimme zoekmachine",
    description: "Vind de publieke aanbestedingen die het beste bij je bedrijf passen uit duizenden opties met onze geavanceerde zoekfunctie. Filter op regio, sector, deadline en meer.",
  },
  {
    icon: RiChatSmile2Line,
    title: "Procy AI assistent",
    description: "Onze AI-tool analyseert lange en complexe aanbestedingsdocumenten en biedt beknopte samenvattingen, zodat je snel kunt bepalen welke kansen je wilt benutten.",
  },
  {
    icon: FileCheck,
    title: "Inzichtelijke analyses",
    description: "Krijg waardevolle inzichten over je concurrenten: ontdek wie ze zijn en welke opdrachten ze hebben gewonnen voor welke prijs.",
  },
  {
    icon: CalendarClock,
    title: "Automatische notificaties",
    description: "Ontvang dagelijks relevante overheidsopdrachten die perfect aansluiten bij je bedrijfsprofiel, zodat je nooit een deadline mist.",
  },
  {
    icon: Bot,
    title: "Klaar voor AI-agents",
    description: "Koppel Claude, ChatGPT of je eigen agent via MCP en OAuth. Je agent kan zelf een account aanmaken en betaalt per gebruik. Lees meer op de pagina over AI-agents.",
    href: "/agents",
  },
  {
    icon: Code2,
    title: "100% open-source",
    description: "Alle code is open source onder de MIT-licentie, ook de API voor agents. Iedereen kan ze nakijken en verbeteren, en je kan ze zelf hosten. Je zit nergens aan vast.",
    href: "https://github.com/eludum/proclogic_api",
  },
]

export default function Features() {
  return (
    <section
      id="features"
      aria-labelledby="features-title"
      className="mx-auto w-full max-w-6xl px-3 py-16"
    >
      <div className="text-center mb-16">
        <h2
          id="features-title"
          className="inline-block bg-gradient-to-br from-astral-700 to-astral-500 bg-clip-text py-2 text-4xl font-bold tracking-tighter text-transparent sm:text-5xl md:text-5xl dark:from-astral-400 dark:to-astral-300"
        >
          Maximaliseer je kansen bij overheidsopdrachten
        </h2>
        <p className="mt-6 max-w-3xl mx-auto text-lg leading-7 text-gray-600 dark:text-gray-400">
          Het vinden en winnen van overheidsopdrachten is vaak een uitdaging, maar met ProcLogic ben je verzekerd van het maximale resultaat. Onze geavanceerde AI-technologie elimineert traditionele obstakels zoals lage slaagkansen en tijdverlies.
        </p>
      </div>

      <div className="mt-16 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
        {features.map((feature, index) => (
          <div key={index} className="group relative bg-white dark:bg-gray-900 p-6 rounded-xl border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-md transition-all duration-300">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-astral-100 text-astral-600 transition-all duration-300 group-hover:bg-astral-600 group-hover:text-white group-hover:scale-110 dark:bg-astral-900/50 dark:text-astral-400 dark:group-hover:bg-astral-700 dark:group-hover:text-white">
              <feature.icon className="h-7 w-7" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50">
              {feature.title}
            </h3>
            <p className="mt-2 text-base text-gray-600 dark:text-gray-400">
              {feature.description}
            </p>
            {feature.href && (
              <a
                href={feature.href}
                className="mt-4 inline-block text-sm font-medium text-astral-600 hover:text-astral-700 dark:text-astral-400"
              >
                Meer info →
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}