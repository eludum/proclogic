import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../Accordion";

const faqs = [
  {
    question: "Wat is ProcLogic?",
    answer: "ProcLogic is een intelligent platform voor het vinden en analyseren van publieke aanbestedingen. Het helpt bedrijven om relevante aanbestedingskansen te ontdekken op basis van hun profiel, biedt AI-analyses van aanbestedingsdocumenten, en stelt u in staat om efficiënt te communiceren over aanbestedingen."
  },
  {
    question: "Hoe vindt ProcLogic geschikte aanbestedingen voor mijn bedrijf?",
    answer: "ProcLogic gebruikt AI-technologie om uw bedrijfsprofiel te vergelijken met beschikbare aanbestedingen. Het systeem analyseert factoren zoals uw sector, regio, activiteiten en accreditaties om een matchpercentage te berekenen. Aanbestedingen met een hoge match worden automatisch aanbevolen in uw dashboard."
  },
  {
    question: "Kan ik met ProcLogic AI direct vragen stellen over aanbestedingen?",
    answer: "Ja, ProcLogic beschikt over een ingebouwde AI-assistent waarmee u vragen kunt stellen over specifieke aanbestedingen. De AI heeft toegang tot alle documenten en kan snel antwoorden geven over vereisten, deadlines en andere belangrijke details. Dit helpt u om sneller te beslissen of een aanbesteding geschikt is voor uw bedrijf."
  },
  {
    question: "Hoe werkt het opslaan en bijhouden van aanbestedingen?",
    answer: "U kunt interessante aanbestedingen eenvoudig opslaan in uw persoonlijke lijst. ProcLogic houdt bij welke aanbestedingen u heeft bekeken en geeft notificaties over belangrijke updates, zoals naderende deadlines. Zo mist u nooit meer een kans of deadline."
  },
  {
    question: "Welke filters kan ik gebruiken om aanbestedingen te zoeken?",
    answer: "ProcLogic biedt uitgebreide filtermogelijkheden, waaronder zoeken op sector, regio, CPV-codes, datumbereik en status. Premium gebruikers hebben toegang tot geavanceerde filters en kunnen zoeken in de volledige tekst van aanbestedingsdocumenten."
  },
  {
    question: "Hoe beveiligd is mijn bedrijfsinformatie in ProcLogic?",
    answer: "ProcLogic gebruikt geavanceerde beveiligingsmaatregelen om uw gegevens te beschermen. Alle communicatie verloopt via versleutelde verbindingen, en we gebruiken veilige authenticatie via Clerk. Uw bedrijfsgegevens worden alleen gebruikt om relevante aanbestedingen te vinden en worden nooit gedeeld met derden."
  }
];

export function Faqs() {
  return (
    <section className="mt-20 sm:mt-36" aria-labelledby="faq-title">
      <div className="grid grid-cols-1 lg:grid-cols-12 lg:gap-14">
        <div className="col-span-full sm:col-span-5">
          <h2
            id="faq-title"
            className="inline-block scroll-my-24 bg-linear-to-br from-gray-900 to-gray-800 bg-clip-text py-2 pr-2 text-2xl font-bold tracking-tighter text-transparent lg:text-3xl dark:from-gray-50 dark:to-gray-300"
          >
            Veelgestelde vragen
          </h2>
          <p className="mt-4 text-base leading-7 text-gray-600 dark:text-gray-400">
            Kunt u het antwoord niet vinden dat u zoekt? Neem dan gerust contact op met ons{" "}
            <a
              href="/contact"
              className="font-medium text-astral-600 hover:text-astral-300 dark:text-astral-400"
            >
              supportteam
            </a>{" "}
            voor persoonlijke hulp.
          </p>
        </div>
        <div className="col-span-full mt-6 lg:col-span-7 lg:mt-0">
          <Accordion type="multiple" className="mx-auto">
            {faqs.map((item) => (
              <AccordionItem
                value={item.question}
                key={item.question}
                className="py-3 first:pb-3 first:pt-0"
              >
                <AccordionTrigger>{item.question}</AccordionTrigger>
                <AccordionContent className="text-gray-600 dark:text-gray-400">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}