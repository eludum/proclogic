import { Button } from '@/components/Button';
import { RiArrowRightLine, RiRobotLine, RiSendPlaneLine } from '@remixicon/react';
import { BookOpen, Brain, CheckCircle, Clock, FileText } from 'lucide-react';
import Link from 'next/link';
import { Logo } from '../../../public/Logo';

export default function ProcyPage() {
    // Mock chat conversation
    const chatMessages = [
        {
            role: "user",
            content: "Wat zijn de belangrijkste vereisten van deze aanbesteding voor de renovatie van het gemeentehuis?"
        },
        {
            role: "assistant",
            content: "Op basis van de documenten zie ik de volgende hoofdvereisten voor deze aanbesteding:\n\n• **Ervaring**: Minimaal 5 jaar ervaring met openbare bouwprojecten\n• **Certificering**: VCA-certificering voor alle betrokken aannemers\n• **Duurzaamheid**: Ervaring met duurzame bouwmaterialen en BREEAM-standaarden\n• **Team**: Een team van tenminste 2 projectleiders en 10 vakbekwame arbeiders\n• **Financiën**: Bewijs van financiële stabiliteit (jaarrekeningen laatste 3 jaar)\n\nWil je dat ik dieper inga op een van deze punten?"
        },
        {
            role: "user",
            content: "Kun je me helpen met het opstellen van een eerste offerte?"
        },
        {
            role: "assistant",
            content: "Natuurlijk! Ik help je graag met het opstellen van een sterke offerte. Laten we beginnen met de structuur:\n\n**1. Executive Summary**\n- Korte samenvatting van je aanpak\n- Waarom jouw bedrijf de beste keuze is\n\n**2. Technische aanpak**\n- Bouwmethoden en materialen\n- Tijdsplanning en faseringsplan\n- Kwaliteitscontrole\n\n**3. Team en ervaring**\n- Projectteam samenstelling\n- Relevante referentieprojecten\n- Certificeringen\n\nZal ik beginnen met het uitwerken van de executive summary op basis van je bedrijfsprofiel?"
        }
    ];

    const capabilities = [
        {
            icon: <FileText className="w-6 h-6" />,
            title: "Document analyse",
            description: "Analyseert alle aanbestedingsdocumenten en vat de belangrijkste punten samen"
        },
        {
            icon: <Brain className="w-6 h-6" />,
            title: "Intelligente antwoorden",
            description: "Beantwoordt complexe vragen over vereisten, procedures en deadlines"
        },
        {
            icon: <Clock className="w-6 h-6" />,
            title: "24/7 beschikbaar",
            description: "Krijg direct antwoorden, ongeacht het tijdstip"
        },
        {
            icon: <BookOpen className="w-6 h-6" />,
            title: "Offerte ondersteuning",
            description: "Helpt bij het opstellen van competitieve offertes en voorstellen"
        }
    ];

    const useCases = [
        {
            title: "Vereisten begrijpen",
            description: "\"Wat zijn de technische specificaties voor dit project?\"",
            example: "Procy analyseert alle documenten en geeft een overzichtelijke samenvatting"
        },
        {
            title: "Deadline planning",
            description: "\"Wanneer moeten alle documenten worden ingediend?\"",
            example: "Krijg een compleet overzicht van alle belangrijke data en deadlines"
        },
        {
            title: "Concurrentie analyse",
            description: "\"Wie zijn mijn belangrijkste concurrenten voor deze aanbesteding?\"",
            example: "Inzicht in marktspelers en hun sterke punten"
        },
        {
            title: "Offerte strategie",
            description: "\"Hoe kan ik mijn offerte onderscheidend maken?\"",
            example: "Concrete suggesties voor een winnende aanpak"
        }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-white dark:from-slate-900 dark:to-slate-800">
            {/* Header */}
            <header className="border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm sticky top-0 z-50">
                <div className="max-w-6xl mx-auto px-4 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                            <Logo className="w-8 h-8" />
                            <span className="text-xl font-bold text-gray-900 dark:text-white">ProcLogic</span>
                        </div>
                        <div className="flex items-center space-x-4">
                            <Link href="/" className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors">
                                Terug naar home
                            </Link>
                            <Button href="/contact" variant="primary">
                                Start nu
                            </Button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Hero Section */}
            <section className="pt-20 pb-16 px-4">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16">
                        <div className="flex items-center justify-center mb-6">
                            <div className="p-4 rounded-2xl bg-gradient-to-br from-astral-100 to-blue-100 dark:from-astral-900/30 dark:to-blue-900/30">
                                <RiRobotLine className="w-12 h-12 text-astral-600 dark:text-astral-400" />
                            </div>
                        </div>
                        <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-br from-astral-700 via-astral-600 to-astral-700 bg-clip-text text-transparent mb-6">
                            Procy
                        </h1>
                        <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 dark:text-white mb-6">
                            Je intelligente AI-assistent voor aanbestedingen
                        </h2>
                        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto mb-8">
                            Stel elke vraag over aanbestedingen en krijg direct intelligente antwoorden.
                            Procy analyseert documenten, helpt bij offertes en bespaart je uren zoekwerk.
                        </p>
                    </div>

                    {/* Interactive Chat Demo */}
                    <div className="max-w-4xl mx-auto mb-16">
                        <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-800 overflow-hidden">
                            {/* Chat Header */}
                            <div className="p-4 border-b border-gray-200 dark:border-gray-800 bg-gradient-to-r from-astral-50 to-blue-50 dark:from-astral-900/20 dark:to-blue-900/20">
                                <div className="flex items-center space-x-3">
                                    <div className="w-10 h-10 rounded-full bg-astral-100 dark:bg-astral-800 flex items-center justify-center">
                                        <RiRobotLine className="w-5 h-5 text-astral-600 dark:text-astral-400" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-gray-900 dark:text-white">Procy</h3>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">Online • Altijd beschikbaar</p>
                                    </div>
                                    <div className="ml-auto">
                                        <span className="px-3 py-1 text-xs font-medium bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-full">
                                            Live demo
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Chat Messages */}
                            <div className="p-6 space-y-6 max-h-96 overflow-y-auto">
                                {chatMessages.map((message, index) => (
                                    <div key={index} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                        <div className={`max-w-[80%] p-4 rounded-2xl ${message.role === 'user'
                                                ? 'bg-astral-600 text-white'
                                                : 'bg-gray-50 dark:bg-slate-800 text-gray-700 dark:text-gray-300'
                                            }`}>
                                            <p className="whitespace-pre-line text-sm leading-relaxed">{message.content}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Chat Input */}
                            <div className="p-4 border-t border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-slate-800">
                                <div className="flex items-center space-x-3">
                                    <input
                                        type="text"
                                        placeholder="Stel een vraag over deze aanbesteding..."
                                        className="flex-1 bg-white dark:bg-slate-700 border border-gray-300 dark:border-gray-600 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-astral-500"
                                        disabled
                                    />
                                    <button
                                        className="bg-astral-600 hover:bg-astral-700 text-white rounded-xl p-3 transition-colors disabled:opacity-50"
                                        disabled
                                    >
                                        <RiSendPlaneLine className="w-5 h-5" />
                                    </button>
                                </div>
                                <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 text-center">
                                    Demo interface - Neem contact op om Procy te gebruiken
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Capabilities Section */}
            <section className="py-20 px-4 bg-white dark:bg-slate-900">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">
                            Wat kan Procy voor je doen?
                        </h2>
                        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                            Procy is speciaal getraind voor Belgische aanbestedingen en begrijpt de complexiteit van overheidsopdrachten.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {capabilities.map((capability, index) => (
                            <div key={index} className="text-center p-6 rounded-xl bg-gradient-to-br from-astral-50 to-blue-50 dark:from-astral-900/20 dark:to-blue-900/20 border border-astral-100 dark:border-astral-800">
                                <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-astral-100 dark:bg-astral-800 text-astral-600 dark:text-astral-400 mb-4">
                                    {capability.icon}
                                </div>
                                <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">{capability.title}</h3>
                                <p className="text-gray-600 dark:text-gray-400">{capability.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Use Cases Section */}
            <section className="py-20 px-4">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">
                            Veelgestelde vragen aan Procy
                        </h2>
                        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                            Ontdek hoe andere bedrijven Procy gebruiken om sneller en effectiever aanbestedingen te winnen.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {useCases.map((useCase, index) => (
                            <div key={index} className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-gray-200 dark:border-gray-800 shadow-lg">
                                <h3 className="text-lg font-semibold mb-3 text-gray-900 dark:text-white">{useCase.title}</h3>
                                <div className="mb-4 p-3 bg-gray-50 dark:bg-slate-800 rounded-lg border-l-4 border-astral-500">
                                    <p className="text-sm italic text-gray-700 dark:text-gray-300">"{useCase.description}"</p>
                                </div>
                                <p className="text-sm text-gray-600 dark:text-gray-400">{useCase.example}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features List */}
            <section className="py-20 px-4 bg-white dark:bg-slate-900">
                <div className="max-w-4xl mx-auto">
                    <div className="bg-gradient-to-br from-gray-50 to-white dark:from-slate-800 dark:to-slate-900 rounded-2xl p-8 border border-gray-200 dark:border-gray-700">
                        <h3 className="text-2xl font-bold mb-6 text-center text-gray-900 dark:text-white">
                            Procy's krachtige functies
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {[
                                "Natuurlijke taalverwerking in het Nederlands",
                                "Analyse van PDF's, Word docs en Excel bestanden",
                                "Contextbewuste antwoorden op basis van alle documenten",
                                "Helpt bij het opstellen van offertes en voorstellen",
                                "Inzicht in juridische vereisten en procedures",
                                "Vergelijking met eerdere aanbestedingen",
                                "Deadline tracking en herinneringen",
                                "Samenvatting van complexe technische specificaties"
                            ].map((feature, index) => (
                                <div key={index} className="flex items-start space-x-3">
                                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                                    <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Pricing Highlight Section */}
            <section className="py-16 px-4 bg-white dark:bg-slate-900">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
                        Chat met Procy vanaf €89/maand
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400 mb-6">
                        Krijg 24/7 toegang tot je persoonlijke AI-assistent voor aanbestedingen.
                    </p>
                    <div className="bg-gradient-to-br from-astral-50 to-blue-50 dark:from-astral-900/20 dark:to-blue-900/20 rounded-xl p-6 border border-astral-100 dark:border-astral-800">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                            <div>
                                <div className="text-2xl font-bold text-astral-600 dark:text-astral-400">24/7</div>
                                <div className="text-sm text-gray-600 dark:text-gray-400">Altijd beschikbaar</div>
                            </div>
                            <div>
                                <div className="text-2xl font-bold text-astral-600 dark:text-astral-400">∞</div>
                                <div className="text-sm text-gray-600 dark:text-gray-400">Onbeperkt chatten</div>
                            </div>
                            <div>
                                <div className="text-2xl font-bold text-astral-600 dark:text-astral-400">🇳🇱</div>
                                <div className="text-sm text-gray-600 dark:text-gray-400">Nederlands + documenten</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 px-4 bg-gradient-to-br from-astral-50 to-blue-50 dark:from-astral-900/20 dark:to-blue-900/20">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">
                        Klaar om Procy te ontmoeten?
                    </h2>
                    <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
                        Start een gesprek met je nieuwe AI-assistent en ervaar hoe eenvoudig aanbestedingen kunnen zijn.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
                        <Button href="/contact" variant="primary" size="lg">
                            Start met Procy
                            <RiArrowRightLine className="w-5 h-5 ml-2" />
                        </Button>
                        <Button href="/pricing" variant="secondary" size="lg">
                            Bekijk alle tarieven
                        </Button>
                    </div>

                    <div className="bg-white dark:bg-slate-800 rounded-lg p-4 max-w-md mx-auto border border-gray-200 dark:border-gray-700">
                        <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">Starter plan vanaf:</div>
                        <div className="text-2xl font-bold text-gray-900 dark:text-white">€89<span className="text-lg font-normal text-gray-500">/maand</span></div>
                        <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                            Direct toegang • Maandelijks opzegbaar • Inclusief Procy
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}