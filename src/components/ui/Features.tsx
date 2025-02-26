import { Bot, Building2, CalendarClock, FileCheck, Search, TrendingUp } from 'lucide-react'
import { Badge } from "../Badge"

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
      <Badge>AI-gedreven Inzichten</Badge>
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

      {/* Customer success highlight */}
      <div className="mt-24 rounded-2xl bg-gradient-to-r from-indigo-50 to-indigo-100 p-8 dark:from-indigo-950/50 dark:to-indigo-900/30 dark:border dark:border-indigo-800/50">
        <div className="flex flex-col md:flex-row gap-8">
          <div className="md:w-3/5">
            <Badge className="bg-white text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">Klantcase</Badge>
            <h3 className="mt-4 text-2xl font-bold text-gray-900 dark:text-gray-50">
              "ProcLogic heeft onze slagingskans met 87% verhoogd"
            </h3>
            <p className="mt-4 text-gray-700 dark:text-gray-300">
              "Dankzij ProcLogic hebben we in het afgelopen jaar drie grote aanbestedingen binnengehaald die we anders waarschijnlijk hadden gemist.
              De AI-analyses besparen ons enorm veel tijd bij het doornemen van complexe aanbestedingsdocumenten en geven ons waardevolle inzichten over
              hoe we onze offerte kunnen optimaliseren voor verschillende soorten opdrachten."
            </p>
            <div className="mt-6 flex items-center">
              <div className="h-12 w-12 rounded-full bg-indigo-200 dark:bg-indigo-800"></div>
              <div className="ml-4">
                <p className="font-medium text-gray-900 dark:text-gray-50">Anna Janssen</p>
                <p className="text-gray-600 dark:text-gray-400">Aanbestedingsspecialist, TechSolutions</p>
              </div>
            </div>
          </div>
          <div className="md:w-2/5 flex items-center justify-center">
            <div className="rounded-xl bg-white p-6 shadow-md dark:bg-gray-800">
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-300">Voor ProcLogic</span>
                  <span className="font-medium text-gray-900 dark:text-gray-50">12%</span>
                </div>
                <div className="h-2 w-full rounded-full bg-gray-100 dark:bg-gray-700">
                  <div className="h-2 w-[12%] rounded-full bg-gray-400 dark:bg-gray-500"></div>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-300">Met ProcLogic</span>
                  <span className="font-medium text-gray-900 dark:text-gray-50">87%</span>
                </div>
                <div className="h-2 w-full rounded-full bg-gray-100 dark:bg-gray-700">
                  <div className="h-2 w-[87%] rounded-full bg-indigo-600 dark:bg-indigo-500"></div>
                </div>
                <p className="text-sm text-center text-gray-500 dark:text-gray-400 pt-2">
                  Slagingspercentage bij aanbestedingen
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

    </section>
  )
}