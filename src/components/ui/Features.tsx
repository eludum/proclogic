import { RiChatSmile2Line } from '@remixicon/react'
import { Building2, CalendarClock, FileCheck, Search, TrendingUp, Code2 } from 'lucide-react'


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
    icon: Building2,
    title: "Complete dekking",
    description: "Ontdek alle langlopende contractmogelijkheden en terugkerende opdrachten in diverse sectoren, van A tot Z.",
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
    icon: TrendingUp,
    title: "Efficiënter proces",
    description: "Stel gerichtere offertes op met een hogere slaagkans dan traditionele methoden, dankzij de krachtige inzichten van ons platform.",
  },
  {
    icon: Code2,
    title: "100% Open Source",
    description: "Volledig transparant en open source platform. Vertrouw op code die iedereen kan inspecteren, bijdragen en verbeteren. Geen vendor lock-in, volledige controle.",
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
          </div>
        ))}
      </div>
    </section>
  )
}