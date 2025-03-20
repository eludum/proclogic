import { Quote } from "lucide-react"
import Image from "next/image"
import Balancer from "react-wrap-balancer"

export default function Testimonial() {
  return (
    <section
      id="testimonial"
      aria-label="Testimonial"
      className="relative py-24 overflow-hidden"
    >
      {/* Simpler background with a slight angle */}
      <div className="absolute inset-0 bg-astral-200 dark:bg-gray-900 -z-10">
        <div className="absolute top-0 right-0 w-2/3 h-full bg-astral-300/50 dark:bg-astral-900/50 -skew-x-6 transform translate-x-20"></div>
      </div>

      {/* Subtle decorative elements */}
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-astral-300/30 dark:bg-astral-800/30 rounded-full translate-x-1/4 translate-y-1/4 blur-xl"></div>
      <div className="absolute top-20 left-10 w-40 h-40 bg-astral-100/50 dark:bg-astral-800/20 rounded-full -translate-x-1/2 blur-xl"></div>

      <div className="max-w-7xl mx-auto px-6 relative">

        <div className="flex flex-col lg:flex-row items-stretch gap-8 lg:gap-12 relative">
          {/* Profile section */}
          <div className="w-full lg:w-1/3 bg-astral-600 dark:bg-astral-800 text-white rounded-xl overflow-hidden shadow-lg">
            <div className="p-8 flex flex-col items-center lg:items-start">
              {/* Photo with subtle effect */}
              <div className="mb-6 relative">
                <Image
                  width={200}
                  height={200}
                  src="/images/logo-ebm-bv.png"
                  alt="Portrait of Aykut Aksoy"
                />
              </div>

              <h3 className="text-2xl font-bold">Aykut Aksoy</h3>
              <p className="text-astral-200 dark:text-astral-300 mb-3">Bedrijfsleider</p>

              <a
                href="https://ebmbvba.be/"
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-2 bg-white/10 hover:bg-white/20 px-5 py-2 rounded-lg text-white transition-colors duration-300 flex items-center"
              >
                <span>EBM BV</span>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform">
                  <path fillRule="evenodd" d="M5.22 14.78a.75.75 0 001.06 0l7.22-7.22v5.69a.75.75 0 001.5 0v-7.5a.75.75 0 00-.75-.75h-7.5a.75.75 0 000 1.5h5.69l-7.22 7.22a.75.75 0 000 1.06z" clipRule="evenodd" />
                </svg>
              </a>
            </div>
          </div>

          {/* Testimonial content */}
          <div className="w-full lg:w-2/3 bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 lg:p-10 relative">
            {/* Subtle quote mark */}
            <div className="absolute top-6 left-6 opacity-10">
              <Quote size={60} className="text-astral-500 dark:text-astral-700" />
            </div>

            <blockquote className="relative pl-6 pt-4">
              <p className="text-lg md:text-xl text-gray-700 dark:text-gray-300 leading-relaxed">
                <Balancer>
                  &quot;Dankzij ProcLogic hebben we het afgelopen jaar een grote publieke aanbesteding binnengehaald die we anders waarschijnlijk over het hoofd hadden gezien. De AI-analyses besparen ons niet alleen enorm veel tijd bij het doorlichten van complexe aanbestedingsdocumenten, maar bieden ook waardevolle inzichten om onze offertes beter af te stemmen op verschillende soorten opdrachten.&quot;
                </Balancer>
              </p>
            </blockquote>

          </div>
        </div>
      </div>
    </section>
  )
}