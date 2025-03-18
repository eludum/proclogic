"use client"

import { Badge } from '@/components/Badge';
import { Button } from '@/components/Button';
import { RiArrowRightLine, RiBarChart2Line, RiChatSmile2Line, RiNotification4Line } from '@remixicon/react';
import { CalendarClock, CheckCircle, Clock, FileText, Search, Star } from 'lucide-react';

export default function HowItWorksSection() {
  // Fake data to simulate the app's components with construction focus in Belgium
  const fakePublications = [
    {
      id: "pub-001",
      title: "Renovatie van gemeentelijk administratief centrum",
      organisation: "Stad Gent",
      deadline: "2025-05-12",
      match: 92,
      sector: "Bouwwerkzaamheden",
      isRecommended: true,
      isNew: true
    },
    {
      id: "pub-002",
      title: "Heraanleg van fietsinfrastructuur in stadscentrum",
      organisation: "Stad Antwerpen",
      deadline: "2025-04-28",
      match: 87,
      sector: "Bouwwerkzaamheden",
      isRecommended: true,
      isNew: false
    },
    {
      id: "pub-003",
      title: "Bouw van nieuw schoolgebouw met sportfaciliteiten",
      organisation: "Gemeente Leuven",
      deadline: "2025-06-15",
      match: 42,
      sector: "Bouwwerkzaamheden",
      isRecommended: false,
      isNew: true
    }
  ];

  // Fake chat interactions to simulate the Procy AI assistant
  const fakeChat = [
    { role: "user", content: "Wat zijn de belangrijkste vereisten van deze aanbesteding?" },
    { role: "assistant", content: "De belangrijkste vereisten voor deze aanbesteding zijn:\n\n1. Minimaal 5 jaar ervaring met openbare bouwprojecten\n2. VCA-certificering voor alle betrokken aannemers\n3. Ervaring met duurzame bouwmaterialen en BREEAM-standaarden\n4. Een team van tenminste 2 projectleiders en 10 vakbekwame arbeiders" }
  ];

  // Function to format date
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('nl-NL', options);
  };

  // Function to calculate days remaining
  const getDaysRemaining = (dateString) => {
    const deadline = new Date(dateString);
    const today = new Date();
    const diffTime = deadline - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <section className="mx-auto w-full max-w-6xl px-3 pt-20 pb-24">
      <div className="text-center mb-16">
        <h2 className="font-bold text-3xl tracking-tight mb-4">Zo werkt ProcLogic</h2>
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Ontdek hoe ProcLogic je zoektocht naar relevante overheidsopdrachten transformeert met AI-technologie
        </p>
      </div>

      {/* Step 1: AI-matching and discovery */}
      <div className="relative mb-20">
        <div className="absolute left-1/2 transform -translate-x-1/2 -top-8">
          <div className="bg-astral-100 text-astral-700 dark:bg-astral-900 dark:text-astral-300 rounded-full w-16 h-16 flex items-center justify-center font-bold text-xl shadow-md">1</div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-xl shadow-lg p-6 border border-gray-100 dark:border-gray-800">
          <div className="flex flex-col md:flex-row gap-8">
            <div className="flex-1">
              <h3 className="text-xl font-semibold mb-3 flex items-center">
                <Search size={22} className="mr-2 text-astral-600 dark:text-astral-400" />
                Gepersonaliseerde aanbevelingen
              </h3>
              <p className="mb-5 text-gray-600 dark:text-gray-400">
                ProcLogic analyseert duizenden overheidsopdrachten en gebruikt AI om perfect passende mogelijkheden voor je bedrijf te identificeren op basis van je bedrijfsprofiel, sector en ervaring.
              </p>

              {/* Key Features for Step 1 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                <div className="flex items-start gap-2">
                  <CheckCircle size={18} className="text-green-500 mt-0.5 shrink-0" />
                  <span className="text-sm">Match-percentage op basis van je bedrijfsprofiel</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle size={18} className="text-green-500 mt-0.5 shrink-0" />
                  <span className="text-sm">Mogelijkheid om het zoekgebied uit te breiden of te vernauwen</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle size={18} className="text-green-500 mt-0.5 shrink-0" />
                  <span className="text-sm">Realtime updates en nieuwe kansen</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle size={18} className="text-green-500 mt-0.5 shrink-0" />
                  <span className="text-sm">Slimme filters voor nauwkeurige resultaten</span>
                </div>
              </div>
            </div>

            {/* Interactive component mockup */}
            <div className="md:w-1/2 bg-slate-50 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-4 shrink-0">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium">Aanbevolen aanbestedingen</h4>
                <Badge>AI-Selectie</Badge>
              </div>

              <div className="space-y-3">
                {fakePublications.map((pub, index) => (
                  <div key={index} className={`bg-white dark:bg-slate-900 rounded-md p-3 border ${pub.isRecommended ? 'border-astral-200 dark:border-astral-800' : 'border-gray-200 dark:border-gray-700'}`}>
                    <div className="flex justify-between items-start mb-1">
                      <h5 className="text-sm font-medium line-clamp-1">{pub.title}</h5>
                      {pub.isRecommended && (
                        <Star size={16} className="text-amber-500 shrink-0" />
                      )}
                    </div>
                    <div className="flex items-center text-xs text-gray-500 dark:text-gray-400 mb-2">
                      <span>{pub.organisation}</span>
                      <span className="mx-1">•</span>
                      <span>{pub.sector}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <div className="flex items-center text-xs">
                        <Clock size={14} className="mr-1 text-gray-400" />
                        <span>{getDaysRemaining(pub.deadline)} dagen resterend</span>
                      </div>
                      <div className={`text-xs font-medium rounded-full px-2 py-0.5 ${pub.match > 90 ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' : 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400'}`}>
                        {pub.match}% match
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Step 2: AI Chat and Analysis */}
      <div className="relative mb-20">
        <div className="absolute left-1/2 transform -translate-x-1/2 -top-8">
          <div className="bg-astral-100 text-astral-700 dark:bg-astral-900 dark:text-astral-300 rounded-full w-16 h-16 flex items-center justify-center font-bold text-xl shadow-md">2</div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-xl shadow-lg p-6 border border-gray-100 dark:border-gray-800">
          <div className="flex flex-col md:flex-row gap-8">
            {/* Interactive component mockup (Chat) */}
            <div className="md:w-1/2 bg-slate-50 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 overflow-hidden shrink-0">
              <div className="bg-astral-100 dark:bg-astral-900/40 px-4 py-3 border-b border-slate-200 dark:border-slate-700">
                <div className="flex items-center gap-2">
                  <RiChatSmile2Line className="text-astral-600 dark:text-astral-400 size-5" />
                  <h4 className="font-medium relative">
                    Procy
                  </h4>
                </div>
              </div>

              <div className="p-4 space-y-4 h-64 overflow-y-auto">
                {fakeChat.map((message, index) => (
                  <div key={index} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[80%] p-3 rounded-lg ${message.role === 'user'
                      ? 'bg-astral-600 text-white'
                      : 'bg-white dark:bg-slate-900 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700'
                      }`}>
                      <p className="whitespace-pre-line text-sm">{message.content}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-slate-200 dark:border-slate-700 p-3">
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Stel een vraag over deze aanbesteding..."
                    className="flex-1 bg-white dark:bg-slate-800 border border-gray-300 dark:border-gray-700 rounded-md px-3 py-2 text-sm"
                    disabled
                  />
                  <button className="bg-astral-600 text-white rounded-md px-3 py-2 flex items-center justify-center" disabled>
                    <RiArrowRightLine />
                  </button>
                </div>
              </div>
            </div>

            <div className="flex-1">
              <h3 className="text-xl font-semibold mb-3 flex items-center">
                <RiChatSmile2Line size={22} className="mr-2 text-astral-600 dark:text-astral-400" />
                Procy - Je intelligente assistent
              </h3>
              <p className="mb-5 text-gray-600 dark:text-gray-400">
                De geïntegreerde AI-assistent beantwoordt al je vragen over aanbestedingen, analyseert documenten en vat complexe informatie samen zodat je snel inzicht krijgt en betere beslissingen kunt nemen.
              </p>

              {/* Key Features for Step 2 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                <div className="flex items-start gap-2">
                  <CheckCircle size={18} className="text-green-500 mt-0.5 shrink-0" />
                  <span className="text-sm">Direct AI-samenvattingen van alle documenten</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle size={18} className="text-green-500 mt-0.5 shrink-0" />
                  <span className="text-sm">Geen limiet aan vragen of gesprekken</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle size={18} className="text-green-500 mt-0.5 shrink-0" />
                  <span className="text-sm">Inzicht in beoordelingscriteria en succesfactoren</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle size={18} className="text-green-500 mt-0.5 shrink-0" />
                  <span className="text-sm">Antwoorden gebaseerd op de officiële documenten</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Step 3: Tracking and Workflow */}
      <div className="relative mb-12">
        <div className="absolute left-1/2 transform -translate-x-1/2 -top-8">
          <div className="bg-astral-100 text-astral-700 dark:bg-astral-900 dark:text-astral-300 rounded-full w-16 h-16 flex items-center justify-center font-bold text-xl shadow-md">3</div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-xl shadow-lg p-6 border border-gray-100 dark:border-gray-800">
          <div className="flex flex-col md:flex-row gap-8">
            <div className="flex-1">
              <h3 className="text-xl font-semibold mb-3 flex items-center">
                <RiBarChart2Line size={22} className="mr-2 text-astral-600 dark:text-astral-400" />
                Beheer je inschrijvingsproces
              </h3>
              <p className="mb-5 text-gray-600 dark:text-gray-400">
                Houd alles bij in één overzichtelijke werkruimte: deadlines, documenten, notities en statusupdates. Ontvang proactieve herinneringen zodat je geen deadline meer mist.
              </p>

              {/* Key Features for Step 3 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                <div className="flex items-start gap-2">
                  <CheckCircle size={18} className="text-green-500 mt-0.5 shrink-0" />
                  <span className="text-sm">Notificaties voor deadlines en updates</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle size={18} className="text-green-500 mt-0.5 shrink-0" />
                  <span className="text-sm">Visueel overzichtsbord om je projectfasen te beheren</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle size={18} className="text-green-500 mt-0.5 shrink-0" />
                  <span className="text-sm">Overzichtelijke bewaring van aanbestedingsdocumenten</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle size={18} className="text-green-500 mt-0.5 shrink-0" />
                  <span className="text-sm">Gedetailleerde tijdlijn van het proces</span>
                </div>
              </div>
            </div>

            {/* Interactive component mockup */}
            <div className="md:w-1/2 bg-slate-50 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-4 shrink-0">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-medium">Aanbestedingen tijdlijn</h4>
                <div className="flex items-center gap-2">
                  <RiNotification4Line className="text-astral-600 dark:text-astral-400" />
                  <Badge variant="subtle">Aankomend</Badge>
                </div>
              </div>

              <div className="space-y-6 relative">
                {/* Timeline line */}
                <div className="absolute left-1.5 top-1 h-full w-0.5 bg-gray-200 dark:bg-gray-700"></div>

                {/* Timeline items */}
                {fakePublications.map((pub, index) => (
                  <div key={index} className="flex gap-4 relative">
                    <div className={`h-4 w-4 rounded-full mt-1.5 shrink-0 z-10 ${index === 0
                      ? 'bg-astral-500 ring-4 ring-astral-100 dark:ring-astral-900/30'
                      : 'bg-gray-300 dark:bg-gray-600'
                      }`}></div>
                    <div className="flex-1 bg-white dark:bg-slate-900 rounded-md p-3 border border-gray-200 dark:border-gray-700">
                      <div className="flex justify-between items-start mb-1">
                        <h5 className="text-sm font-medium mb-1">{pub.title}</h5>
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400 mb-2">{pub.organisation}</div>
                      <div className="flex justify-between items-center text-xs">
                        <div className="flex items-center">
                          <CalendarClock size={14} className="mr-1 text-gray-400" />
                          <span>Deadline: {formatDate(pub.deadline)}</span>
                        </div>
                        <div className="flex items-center">
                          <FileText size={14} className="mr-1 text-gray-400" />
                          <span>Documenten: {3 + index}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="text-center mt-16">
        <h3 className="text-2xl font-semibold mb-4">Klaar om publieke aanbestedingen efficiënter aan te pakken?</h3>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-6">
          ProcLogic biedt een gratis versie en betaalde opties die zijn afgestemd op jouw behoeften.
          Begin vandaag nog met het ontdekken van nieuwe kansen!
        </p>
        <div className="flex justify-center gap-4">
          <Button variant="secondary" size="lg">Meer informatie</Button>
          <Button size="lg">Start gratis</Button>
        </div>
      </div>
    </section>
  );
}