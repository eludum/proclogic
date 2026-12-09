import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../Accordion";

const faqs = [
  {
    question: "Wat is ProcLogic?",
    answer: "ProcLogic is een intelligent platform voor het vinden en analyseren van publieke aanbestedingen. Het helpt bedrijven om relevante aanbestedingskansen te ontdekken op basis van hun profiel, biedt AI-analyses van aanbestedingsdocumenten, en stelt je in staat om efficiënt te communiceren over aanbestedingen."
  },
  {
    question: "Hoe vindt ProcLogic geschikte aanbestedingen voor mijn bedrijf?",
    answer: "ProcLogic gebruikt AI-technologie om je bedrijfsprofiel te vergelijken met beschikbare aanbestedingen. Het systeem analyseert factoren zoals je sector, regio, activiteiten en accreditaties om een matchpercentage te berekenen. Aanbestedingen met een hoge match worden automatisch aanbevolen in je dashboard."
  },
  {
    question: "Wat is het verschil tussen self-hosted en Managed?",
    answer: "De software is dezelfde. ProcLogic is volledig open source, dus je kan alles zelf hosten zonder iets te betalen. Bij Managed hosten en beheren wij het voor je, met automatische updates en back-ups. Daarnaast is alles voor AI-agents al ingesteld: inloggen via OAuth, accounts aanmaken via de API en betalen per gebruik."
  },
  {
    question: "Kan ik ProcLogic koppelen aan mijn eigen AI-agent?",
    answer: "Ja. ProcLogic heeft een MCP-server op https://api.proclogic.be/mcp. Voeg die URL toe in Claude, ChatGPT, Cursor of je eigen agent en meld je één keer aan. Daarna kan de agent zelf aanbestedingen zoeken, gunningen vergelijken en concurrenten opvolgen. Hij kan ook zelf een account en een API-sleutel aanmaken, en betaalt per gebruik. Meer info vind je op de pagina over AI-agents."
  },
  {
    question: "Wat kan ik verwachten tijdens een onboarding?",
    answer: "Tijdens de onboarding helpt een ProcLogic-specialist je bij het instellen van je bedrijfsprofiel voor optimale matchresultaten. Je krijgt een persoonlijke rondleiding door het platform, praktische tips voor het gebruik van de AI-functies, en hulp bij het instellen van je eerste zoekopdrachten. We zorgen ervoor dat je precies weet hoe je het maximale uit ProcLogic kan halen. De onboarding duurt ongeveer 30-45 minuten en wordt online uitgevoerd."
  },
  {
    question: "Kan ik met Procy direct vragen stellen over aanbestedingen?",
    answer: "Ja, ProcLogic beschikt over een ingebouwde AI assistent genaamd Procy waarmee je vragen kan stellen over specifieke aanbestedingen. Procy heeft toegang tot alle documenten en kan snel antwoorden geven over vereisten, deadlines en andere belangrijke details. Dit helpt je om sneller te beslissen of een aanbesteding geschikt is voor je bedrijf."
  },
  {
    question: "Hoe beveiligd is mijn bedrijfsinformatie in ProcLogic?",
    answer: "ProcLogic gebruikt beveiligingsmaatregelen om je gegevens te beschermen. Alle communicatie verloopt via versleutelde verbindingen, en we gebruiken veilige authenticatie via Clerk. Je bedrijfsgegevens worden alleen gebruikt om relevante aanbestedingen te vinden en worden nooit gedeeld met derden. We voldoen volledig aan de relevant Europese regelgevingen (zoals GDPR)."
  },
  {
    question: "Wat als ik niet tevreden ben met ProcLogic?",
    answer: "Je tevredenheid staat voorop. Als je niet tevreden bent met onze dienstverlening kan je je abonnement maandelijks opzeggen zonder langetermijnverplichtingen. Ons supportteam staat altijd klaar om problemen op te lossen of aanvullende training te bieden als je uitdagingen ervaart met het platform."
  }
];

export function Faqs() {
  return (
    <section className="mt-20 sm:mt-20" aria-labelledby="faq-title">
      <div className="grid grid-cols-1 lg:grid-cols-12 lg:gap-14">
        <div className="col-span-full sm:col-span-5">
          <h2
            id="faq-title"
            className="inline-block scroll-my-24 bg-linear-to-br from-gray-900 to-gray-800 bg-clip-text py-2 pr-2 text-2xl font-bold tracking-tighter text-transparent lg:text-3xl dark:from-gray-50 dark:to-gray-300"
          >
            Veelgestelde vragen
          </h2>
          <p className="mt-4 text-base leading-7 text-gray-600 dark:text-gray-400">
            Kan je het antwoord niet vinden dat je zoekt? Neem dan gerust contact op met ons{" "}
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