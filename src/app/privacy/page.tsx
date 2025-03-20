// src/app/privacy/page.tsx
"use client"

import { Button } from "@/components/Button";
import { PrinterIcon } from "lucide-react";

export default function PrivacyPolicyPage() {
    const handlePrint = () => {
        window.print();
    };

    return (
        <section aria-label="Privacy Policy" className="pt-25 max-w-5xl mx-auto">
            <div className="flex flex-col justify-between gap-4 px-4 py-6 sm:flex-row sm:items-center sm:p-6 border-b border-gray-200 dark:border-gray-800">
                <div className="w-full">
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Privacybeleid</h1>
                </div>
                <div>
                    <Button
                        onClick={handlePrint}
                        variant="secondary"
                        className="flex items-center gap-2"
                    >
                        <PrinterIcon size={16} />
                        <span>Afdrukken</span>
                    </Button>
                </div>
            </div>

            <div className="pt-5">
                <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-gray-800 rounded-lg p-4 sm:p-6">
                    <div className="privacy-content prose dark:prose-invert max-w-none">
                        <h2 className="text-xl font-semibold mb-4">PRIVACYBELEID PROCLOGIC</h2>

                        <h3 className="text-lg font-medium mt-6 mb-3">Inleiding</h3>
                        <p>
                            KoseLogic, als eigenaar van het ProcLogic platform, respecteert uw privacy en is toegewijd aan het beschermen van uw persoonlijke gegevens.
                            Dit privacybeleid informeert u over hoe wij zorgen voor uw persoonsgegevens wanneer u onze website bezoekt of gebruik maakt van onze diensten,
                            ongeacht waar u ons bezoekt, en vertelt u over uw privacyrechten en hoe de wet u beschermt.
                        </p>

                        <h3 className="text-lg font-medium mt-6 mb-3">1. Belangrijke informatie en wie wij zijn</h3>
                        <p>
                            <strong>Doel van dit privacybeleid</strong><br />
                            Dit privacybeleid heeft als doel u te informeren over hoe KoseLogic uw persoonlijke gegevens verzamelt en verwerkt
                            die u ons verstrekt via het ProcLogic platform, inclusief de gegevens die u verstrekt wanneer u zich registreert
                            voor onze diensten, gebruik maakt van ons platform, of deelneemt aan onze eventuele promoties of enquêtes.
                        </p>
                        <p>
                            <strong>Verantwoordelijke voor uw gegevens</strong><br />
                            KoseLogic is de verantwoordelijke voor de verwerking van uw persoonsgegevens (aangeduid als &quot;KoseLogic&quot;, &quot;wij&quot;, &quot;ons&quot; of &quot;onze&quot; in dit privacybeleid).
                            Wij hebben een gegevensbeschermingsfunctionaris aangesteld die verantwoordelijk is voor het toezicht op vragen met betrekking tot dit privacybeleid.
                            Als u vragen heeft over dit privacybeleid, inclusief verzoeken om uw wettelijke rechten uit te oefenen, neem dan contact op
                            met de gegevensbeschermingsfunctionaris via onderstaande gegevens.
                        </p>
                        <p>
                            <strong>Contactgegevens</strong><br />
                            KoseLogic<br />
                            Beukenlaan 18<br />
                            9240 Zele<br />
                            E-mail: info@proclogic.be<br />
                            Telefoon: +32 489 89 58 36
                        </p>

                        <h3 className="text-lg font-medium mt-6 mb-3">2. De gegevens die wij over u verzamelen</h3>
                        <p>
                            Persoonsgegevens, of persoonlijke informatie, betekent elke informatie over een individu waaruit die persoon kan worden geïdentificeerd.
                            Het omvat geen gegevens waar de identiteit is verwijderd (anonieme gegevens).
                        </p>
                        <p>
                            Wij kunnen de volgende categorieën van persoonsgegevens over u verzamelen, gebruiken, opslaan en overdragen:
                        </p>
                        <ul className="list-disc pl-5 my-3 space-y-2">
                            <li><strong>Identiteitsgegevens</strong> zoals voor- en achternaam, gebruikersnaam of vergelijkbare identificaties.</li>
                            <li><strong>Contactgegevens</strong> zoals factuuradres, leveringsadres, e-mailadres en telefoonnummers.</li>
                            <li><strong>Zakelijke gegevens</strong> zoals bedrijfsnaam, BTW-nummer, sectoren en regio&apos;s van activiteit.</li>
                            <li><strong>Financiële gegevens</strong> zoals betaalgegevens en factureringsinformatie.</li>
                            <li><strong>Transactiegegevens</strong> zoals details over betalingen aan en van u en andere details van producten en diensten die u bij ons heeft gekocht.</li>
                            <li><strong>Technische gegevens</strong> zoals IP-adres, inloggegevens, browsertype en -versie, tijdzone-instelling en locatie, browser plug-intypes en -versies, besturingssysteem en platform, en andere technologie op de apparaten die u gebruikt om toegang te krijgen tot deze website.</li>
                            <li><strong>Profielgegevens</strong> zoals uw gebruikersnaam en wachtwoord, aankopen of bestellingen die u doet, uw interesses, voorkeuren, feedback en enquêteantwoorden.</li>
                            <li><strong>Gebruiksgegevens</strong> zoals informatie over hoe u onze website, producten en diensten gebruikt.</li>
                            <li><strong>Marketing- en communicatiegegevens</strong> zoals uw voorkeuren voor het ontvangen van marketing van ons en onze derden en uw communicatievoorkeuren.</li>
                        </ul>

                        <h3 className="text-lg font-medium mt-6 mb-3">3. Hoe wij uw persoonsgegevens verzamelen</h3>
                        <p>
                            Wij gebruiken verschillende methoden om gegevens van en over u te verzamelen, waaronder via:
                        </p>
                        <ul className="list-disc pl-5 my-3 space-y-2">
                            <li><strong>Directe interacties.</strong> U kunt ons uw identiteits-, contact- en financiële gegevens geven door formulieren in te vullen of door met ons te corresponderen via post, telefoon, e-mail of anderszins.</li>
                            <li><strong>Geautomatiseerde technologieën of interacties.</strong> Terwijl u met onze website interacteert, kunnen wij automatisch technische gegevens verzamelen over uw apparatuur, browseacties en -patronen.</li>
                            <li><strong>Derden of openbaar beschikbare bronnen.</strong> Wij kunnen persoonsgegevens over u ontvangen van verschillende derden en openbare bronnen zoals technische gegevens van analytische providers en zoekgegevens van zoekmachines.</li>
                        </ul>

                        <h3 className="text-lg font-medium mt-6 mb-3">4. Hoe wij uw persoonsgegevens gebruiken</h3>
                        <p>
                            Wij zullen uw persoonsgegevens alleen gebruiken wanneer de wet het ons toestaat. Meestal zullen wij uw persoonsgegevens gebruiken in de volgende omstandigheden:
                        </p>
                        <ul className="list-disc pl-5 my-3 space-y-2">
                            <li>Waar wij de overeenkomst moeten uitvoeren die wij op het punt staan aan te gaan of zijn aangegaan met u.</li>
                            <li>Waar het noodzakelijk is voor onze legitieme belangen (of die van een derde) en uw belangen en fundamentele rechten niet zwaarder wegen dan die belangen.</li>
                            <li>Waar wij moeten voldoen aan een wettelijke of regelgevende verplichting.</li>
                        </ul>

                        <p>
                            Hieronder is een beschrijving van alle manieren waarop wij van plan zijn om uw persoonsgegevens te gebruiken, en op welke van de wettelijke grondslagen wij ons daarbij baseren:
                        </p>

                        <ul className="list-disc pl-5 my-3 space-y-2">
                            <li><strong>Om u als nieuwe klant te registreren:</strong> Verwerking van uw gegevens om een dienst te leveren die u heeft aangevraagd (uitvoering van een overeenkomst).</li>
                            <li><strong>Om uw abonnement en betalingen te verwerken:</strong> Noodzakelijk voor de uitvoering van een overeenkomst met u.</li>
                            <li><strong>Om u relevante aanbestedingen te tonen:</strong> Noodzakelijk voor de uitvoering van een overeenkomst met u en in ons legitiem belang om onze diensten te verbeteren.</li>
                            <li><strong>Om u te informeren over wijzigingen in onze diensten:</strong> Noodzakelijk voor de uitvoering van een overeenkomst met u en om te voldoen aan een wettelijke verplichting.</li>
                            <li><strong>Om de ProcLogic website en platform te beheren en te beschermen:</strong> Noodzakelijk voor onze legitieme belangen (voor het runnen van onze business, het verlenen van administratie- en IT-diensten, netwerkbeveiliging).</li>
                            <li><strong>Om uw ervaring te personaliseren:</strong> Noodzakelijk voor onze legitieme belangen (om onze klanten verschillende types producten en diensten te presenteren en onze business te ontwikkelen).</li>
                            <li><strong>Om u suggesties en aanbevelingen te doen over diensten die voor u van belang kunnen zijn:</strong> Noodzakelijk voor onze legitieme belangen (om onze producten/diensten te ontwikkelen en onze business te laten groeien).</li>
                        </ul>

                        <h3 className="text-lg font-medium mt-6 mb-3">5. Bekendmaking van uw persoonsgegevens</h3>
                        <p>
                            Wij kunnen uw persoonsgegevens delen met de hieronder uiteengezette partijen voor de doeleinden die in de tabel in paragraaf 4 hierboven zijn uiteengezet:
                        </p>
                        <ul className="list-disc pl-5 my-3 space-y-2">
                            <li>Interne derde partijen: Andere bedrijven in de KoseLogic groep die als gezamenlijke verwerkingsverantwoordelijken of verwerkers optreden.</li>
                            <li>Externe derde partijen: Dienstverleners die als verwerkers optreden die IT- en systeemadministratiediensten leveren.</li>
                            <li>Professionele adviseurs die als verwerkers of gezamenlijke verwerkingsverantwoordelijken optreden, waaronder advocaten, bankiers, auditors en verzekeraars.</li>
                            <li>Belastingdienst, regelgevende instanties en andere autoriteiten die als verwerkingsverantwoordelijken of gezamenlijke verwerkingsverantwoordelijken optreden, die onder bepaalde omstandigheden rapportage van verwerkingsactiviteiten vereisen.</li>
                            <li>Derde partijen aan wie wij ervoor kiezen om delen van onze business of activa te verkopen, over te dragen of samen te voegen.</li>
                        </ul>
                        <p>
                            Wij vereisen van alle derde partijen dat zij de veiligheid van uw persoonsgegevens respecteren en deze in overeenstemming met de wet behandelen. Wij staan niet toe dat onze externe dienstverleners uw persoonsgegevens voor hun eigen doeleinden gebruiken en staan hen alleen toe uw persoonsgegevens te verwerken voor specifieke doeleinden en in overeenstemming met onze instructies.
                        </p>

                        <h3 className="text-lg font-medium mt-6 mb-3">6. Internationale overdrachten</h3>
                        <p>
                            Wij delen uw persoonsgegevens binnen de KoseLogic groep. Dit kan de overdracht van uw gegevens buiten de Europese Economische Ruimte (EER) inhouden.
                        </p>
                        <p>
                            Wanneer wij uw persoonsgegevens overdragen aan landen buiten de EER, zorgen wij ervoor dat een vergelijkbare mate van bescherming wordt geboden door ervoor te zorgen dat minstens een van de volgende waarborgen wordt geïmplementeerd:
                        </p>
                        <ul className="list-disc pl-5 my-3 space-y-2">
                            <li>Wij zullen uw persoonsgegevens alleen overdragen aan landen waarvan de Europese Commissie heeft bepaald dat zij een adequaat niveau van bescherming voor persoonsgegevens bieden.</li>
                            <li>Waar wij bepaalde dienstverleners gebruiken, kunnen wij specifieke door de Europese Commissie goedgekeurde contracten gebruiken die persoonsgegevens dezelfde bescherming geven als in Europa.</li>
                            <li>Waar wij leveranciers in de VS gebruiken, kunnen wij gegevens aan hen overdragen als zij deel uitmaken van certificeringsregelingen die van hen vereisen om vergelijkbare bescherming te bieden voor persoonsgegevens die tussen Europa en de VS worden gedeeld.</li>
                        </ul>

                        <h3 className="text-lg font-medium mt-6 mb-3">7. Gegevensbeveiliging</h3>
                        <p>
                            Wij hebben passende beveiligingsmaatregelen getroffen om te voorkomen dat uw persoonsgegevens per ongeluk verloren gaan, op ongeoorloofde wijze worden gebruikt of benaderd, gewijzigd of bekendgemaakt. Daarnaast beperken wij de toegang tot uw persoonsgegevens tot die werknemers, agenten, contractanten en andere derde partijen die een zakelijke noodzaak hebben om deze te kennen. Zij zullen uw persoonsgegevens alleen verwerken op onze instructies en zij zijn onderworpen aan een plicht tot geheimhouding.
                        </p>
                        <p>
                            Wij hebben procedures ingesteld om te gaan met vermoedelijke inbreuken op persoonsgegevens en zullen u en elke toepasselijke toezichthouder op de hoogte stellen van een inbreuk waar wij wettelijk toe verplicht zijn.
                        </p>

                        <h3 className="text-lg font-medium mt-6 mb-3">8. Gegevensbewaring</h3>
                        <p>
                            Wij zullen uw persoonsgegevens slechts zo lang bewaren als nodig is om de doeleinden waarvoor wij ze hebben verzameld te vervullen, waaronder het voldoen aan wettelijke, boekhoudkundige of rapportageverplichtingen.
                        </p>
                        <p>
                            Om de juiste bewaartermijn voor persoonsgegevens te bepalen, houden wij rekening met de hoeveelheid, aard en gevoeligheid van de persoonsgegevens, het potentiële risico van schade door ongeoorloofd gebruik of openbaarmaking van uw persoonsgegevens, de doeleinden waarvoor wij uw persoonsgegevens verwerken en of wij die doeleinden op andere wijze kunnen bereiken, en de toepasselijke wettelijke vereisten.
                        </p>
                        <p>
                            In sommige omstandigheden kunnen wij uw persoonsgegevens anonimiseren zodat deze niet langer aan u kunnen worden gekoppeld, in welk geval wij dergelijke informatie kunnen gebruiken zonder verdere kennisgeving aan u.
                        </p>

                        <h3 className="text-lg font-medium mt-6 mb-3">9. Uw wettelijke rechten</h3>
                        <p>
                            Onder bepaalde omstandigheden heeft u rechten onder de gegevensbeschermingswetten met betrekking tot uw persoonsgegevens, waaronder het recht om:
                        </p>
                        <ul className="list-disc pl-5 my-3 space-y-2">
                            <li><strong>Toegang te vragen tot uw persoonsgegevens.</strong> Dit stelt u in staat om een kopie te ontvangen van de persoonsgegevens die wij over u hebben.</li>
                            <li><strong>Correctie van uw persoonsgegevens te vragen.</strong> Dit stelt u in staat om onvolledige of onjuiste gegevens die wij over u hebben te laten corrigeren.</li>
                            <li><strong>Wissing van uw persoonsgegevens te vragen.</strong> Dit stelt u in staat om ons te vragen persoonsgegevens te wissen of te verwijderen waar er geen goede reden is voor ons om deze te blijven verwerken.</li>
                            <li><strong>Bezwaar te maken tegen de verwerking van uw persoonsgegevens.</strong> Dit recht bestaat waar wij vertrouwen op een legitiem belang en er is iets in uw specifieke situatie dat u bezwaar wilt maken tegen verwerking op deze grond.</li>
                            <li><strong>Beperking van de verwerking van uw persoonsgegevens te vragen.</strong> Dit stelt u in staat om ons te vragen de verwerking van uw persoonsgegevens tijdelijk op te schorten.</li>
                            <li><strong>Overdracht van uw persoonsgegevens te vragen.</strong> Wij zullen u, of een door u gekozen derde, uw persoonsgegevens verstrekken in een gestructureerd, veelgebruikt, machineleesbaar formaat.</li>
                            <li><strong>Uw toestemming op elk moment in te trekken</strong> waar wij afhankelijk zijn van toestemming om uw persoonsgegevens te verwerken.</li>
                        </ul>
                        <p>
                            Als u een van de bovengenoemde rechten wilt uitoefenen, neem dan contact met ons op via privacy@proclogic.be.
                        </p>
                        <p>
                            U hoeft geen vergoeding te betalen om toegang te krijgen tot uw persoonsgegevens (of om een van de andere rechten uit te oefenen). Wij kunnen echter een redelijke vergoeding vragen als uw verzoek duidelijk ongegrond, repetitief of buitensporig is. Als alternatief kunnen wij in deze omstandigheden weigeren aan uw verzoek te voldoen.
                        </p>
                        <p>
                            Wij kunnen specifieke informatie van u nodig hebben om ons te helpen uw identiteit te bevestigen en uw recht op toegang tot uw persoonsgegevens te waarborgen (of om uw andere rechten uit te oefenen). Dit is een beveiligingsmaatregel om ervoor te zorgen dat persoonsgegevens niet worden bekendgemaakt aan een persoon die er geen recht op heeft om ze te ontvangen.
                        </p>
                        <p>
                            Wij streven ernaar om binnen een maand op alle legitieme verzoeken te reageren. Soms kan het langer dan een maand duren als uw verzoek bijzonder complex is of als u een aantal verzoeken heeft gedaan. In dit geval zullen wij u op de hoogte stellen en u op de hoogte houden.
                        </p>

                        <h3 className="text-lg font-medium mt-6 mb-3">10. Cookies</h3>
                        <p>
                            U kunt uw browser zo instellen dat deze alle of sommige browsercookies weigert, of u waarschuwt wanneer websites cookies instellen of benaderen. Als u cookies uitschakelt of weigert, houd er dan rekening mee dat sommige delen van deze website ontoegankelijk kunnen worden of niet naar behoren functioneren.
                        </p>

                        <h3 className="text-lg font-medium mt-6 mb-3">11. Wijzigingen aan het privacybeleid</h3>
                        <p>
                            Wij behouden ons het recht voor om dit privacybeleid op elk moment bij te werken. Wij zullen u op de hoogte stellen van eventuele materiële wijzigingen in dit privacybeleid door een kennisgeving op onze website te plaatsen.
                        </p>
                        <p>
                            Het wordt aanbevolen om deze pagina regelmatig te controleren om op de hoogte te blijven van eventuele wijzigingen. Wijzigingen in dit privacybeleid zijn van kracht wanneer ze op deze pagina worden geplaatst.
                        </p>
                    </div>

                    <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700 text-center">
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                            Dit privacybeleid is van toepassing op alle gegevens die door ProcLogic worden verwerkt.
                            Door gebruik te maken van onze diensten, stemt u in met dit privacybeleid.
                        </p>
                    </div>
                </div>
            </div>

            {/* Add print styles */}
            <style jsx global>{`
        @media print {
          body * {
            visibility: hidden;
          }
          .privacy-content, .privacy-content * {
            visibility: visible;
          }
          .privacy-content {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            padding: 2cm;
          }
          button, 
          nav, 
          footer, 
          header {
            display: none !important;
          }
          h2, h3 {
            page-break-after: avoid;
          }
          p, li {
            page-break-inside: avoid;
          }
        }
      `}</style>
        </section>
    );
}