import { Bot, Building2, CalendarClock, FileCheck, Search, TrendingUp } from 'lucide-react'

const features = [
  {
    icon: Search,
    title: "Slimme zoekmachine",
    description: "Vind precies de aanbestedingen die bij uw bedrijf passen met onze geavanceerde zoekfunctie. Filter op regio, sector, deadline en meer.",
  },
  {
    icon: Bot,
    title: "AI-gestuurde analyses",
    description: "Onze AI analyseert complexe aanbestedingsdocumenten en vat deze samen, zodat u snel kunt beslissen welke kansen het meest kansrijk zijn.",
  },
  {
    icon: Building2,
    title: "Raamovereenkomsten",
    description: "Ontdek langlopende contractmogelijkheden en terugkerende opdrachten binnen alle sectoren, van IT en dienstverlening tot bouw en leveringen.",
  },
  {
    icon: FileCheck,
    title: "Concurrentieanalyse",
    description: "Krijg inzicht in wie uw concurrenten zijn, welke opdrachten ze hebben gewonnen en voor welke bedragen ze hebben ingeschreven.",
  },
  {
    icon: CalendarClock,
    title: "Automatische updates",
    description: "Ontvang dagelijkse meldingen over nieuwe aanbestedingen die aansluiten bij uw bedrijfsprofiel, zodat u geen deadlines meer mist.",
  },
  {
    icon: TrendingUp,
    title: "Hogere conversie",
    description: "Dankzij onze AI-gegenereerde inzichten schrijft u gerichtere offertes met een aanzienlijk hogere kans op succes dan traditionele methoden.",
  },
]


export default function Features() {
  return (
    <section
      aria-labelledby="features-title"
      className="mx-auto w-full max-w-6xl px-3"
    >
      <h2
        id="features-title"
        className="mt-2 inline-block bg-gradient-to-br from-indigo-700 to-indigo-500 bg-clip-text py-2 text-4xl font-bold tracking-tighter text-transparent sm:text-6xl md:text-6xl dark:from-indigo-400 dark:to-indigo-300"
      >
        Ontworpen voor succes bij aanbestedingen
      </h2>
      <p className="mt-6 max-w-3xl text-lg leading-7 text-gray-600 dark:text-gray-400">
        ProcLogic's innovatieve AI-technologie elimineert de traditionele obstakels bij het vinden en winnen van overheidsopdrachten.
        Ons platform zorgt voor een nauwkeurige matching, diepgaande analyses en winstgevende strategieën, waardoor uw kans op succes
        aanzienlijk toeneemt en de tijd die u investeert drastisch vermindert.
      </p>

      {/* Feature grid */}
      <div className="mt-16 grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
        {features.map((feature, index) => (
          <div key={index} className="group relative">
            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600 transition-colors group-hover:bg-indigo-600 group-hover:text-white dark:bg-indigo-900/50 dark:text-indigo-400 dark:group-hover:bg-indigo-700 dark:group-hover:text-white">
              <feature.icon className="h-6 w-6" />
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