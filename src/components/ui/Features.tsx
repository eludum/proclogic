import { Bot, Building2, CalendarClock, FileCheck, Search, TrendingUp } from 'lucide-react'

const features = [
  {
    icon: Search,
    title: "Slimme zoekmachine",
    description: "Vind de publieke aanbestedingen die het beste bij je bedrijf passen uit duizenden opties met onze geavanceerde zoekfunctie. Filter op regio, sector, deadline en meer.",
  },
  {
    icon: Bot,
    title: "Procy AI-assistent",
    description: "Onze intelligente assistent analyseert complexe aanbestedingsdocumenten en biedt beknopte samenvattingen, zodat je direct kunt bepalen welke kansen bij je aansluiten.",
  },
  {
    icon: Building2,
    title: "Complete dekking",
    description: "Toegang tot alle publieke aanbestedingen in België, van gemeentelijke projecten tot federale opdrachten in diverse sectoren zoals bouw, IT en dienstverlening.",
  },
  {
    icon: FileCheck,
    title: "Inzichtelijke analyses",
    description: "Krijg waardevolle inzichten over beoordelingscriteria en succesfactoren die je helpen sterke offertes te maken met een hogere slaagkans.",
  },
  {
    icon: CalendarClock,
    title: "Automatische notificaties",
    description: "Ontvang direct updates over nieuwe relevante aanbestedingen die passen bij je bedrijfsprofiel, zodat je nooit een goede kans of deadline mist.",
  },
  {
    icon: TrendingUp,
    title: "Efficiënter proces",
    description: "Beheer je inschrijvingsproces met ons overzichtelijke systeem dat deadlines bijhoudt, documenten bewaart en projectfases visualiseert.",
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
          className="inline-block bg-gradient-to-br from-astral-700 to-astral-500 bg-clip-text py-2 text-4xl font-bold tracking-tighter text-transparent sm:text-5xl md:text-6xl dark:from-astral-400 dark:to-astral-300"
        >
          Maximaliseer je kansen bij overheidsopdrachten
        </h2>
        <p className="mt-6 max-w-3xl mx-auto text-lg leading-7 text-gray-600 dark:text-gray-400">
          Het vinden en winnen van overheidsopdrachten is vaak een uitdaging, maar met ProcLogic ben je verzekerd van het maximale resultaat. Onze geavanceerde AI-technologie elimineert traditionele obstakels zoals lage slaagkansen en tijdsverlies.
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