
export default function Testimonial() {
  return (
    <section id="testimonial" aria-label="Testimonial">

      {/* Customer success highlight */}
      <div className="mt-20 mb-10 bg-indigo-50 dark:bg-gray-900 pt-10 pb-10">
        <div className="flex flex-col md:flex-row gap-8 text-center">
          <div className="md:w-3/5">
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
        </div>
      </div>

    </section>
  )
}
