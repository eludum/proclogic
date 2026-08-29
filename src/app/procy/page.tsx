"use client";

import { Button } from '@/components/Button';
import { RiSendPlaneLine } from '@remixicon/react';
import {
    ArrowRight,
    BarChart3,
    Building2,
    CheckCircle, Clock,
    Database,
    Eye,
    FileSearch,
    FileText,
    Languages,
    MessageSquare,
    PenTool,
    Play,
    Search,
    Shield,
    Sparkles,
    Target
} from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

export default function ProcyPage() {
    const [activeDemo, setActiveDemo] = useState('analysis');
    // const [expandedFeature, setExpandedFeature] = useState<string | null>(null);
    const [selectedUseCase, setSelectedUseCase] = useState('offerte');

    // Mock chat messages for visual demo
    const mockChatMessages = [
        {
            role: "assistant",
            content: "👋 Hallo! Ik ben Procy, je AI assistent voor publieke aanbestedingen. Hoe kan ik je helpen?",
            timestamp: "14:23"
        },
        {
            role: "user",
            content: "Analyseer deze aanbesteding voor renovatie gemeentehuis Gent",
            timestamp: "14:24"
        },
        {
            role: "assistant",
            content: "💰 Budget: €2.850.000\n📅 Deadline: 15 maart 2025\n🎯 Match: 94% (Perfect voor jullie profiel)\n\nHoofdvereisten:\n• 5+ jaar ervaring openbare renovatie\n• VCA-certificering vereist\n\nZal ik een offerte-template maken?",
            timestamp: "14:24",
            hasAttachments: true
        }
    ];

    // const chatMessages = [
    //     {
    //         role: "user",
    //         content: "Wat zijn de belangrijkste vereisten van deze aanbesteding voor de renovatie van het gemeentehuis?"
    //     },
    //     {
    //         role: "assistant",
    //         content: "Op basis van de documenten zie ik de volgende hoofdvereisten voor deze aanbesteding:\n\n• Ervaring: Minimaal 5 jaar ervaring met openbare bouwprojecten\n• Certificering: VCA-certificering voor alle betrokken aannemers\n• Duurzaamheid: Ervaring met duurzame bouwmaterialen en BREEAM-standaarden\n• Team: Een team van tenminste 2 projectleiders en 10 vakbekwame arbeiders\n• Financiën: Bewijs van financiële stabiliteit (jaarrekeningen laatste 3 jaar)\n\nWil je dat ik dieper inga op een van deze punten?"
    //     },
    //     {
    //         role: "user",
    //         content: "Kun je me helpen met het opstellen van een eerste offerte?"
    //     },
    //     {
    //         role: "assistant",
    //         content: "Natuurlijk! Ik help je graag met het opstellen van een sterke offerte. Laten we beginnen met de structuur:\n\n1. Executive Summary\n- Korte samenvatting van je aanpak\n- Waarom jouw bedrijf de beste keuze is\n\n2. Technische aanpak\n- Bouwmethoden en materialen\n- Tijdsplanning en faseringsplan\n- Kwaliteitscontrole\n\n3. Team en ervaring\n- Projectteam samenstelling\n- Relevante referentieprojecten\n- Certificeringen\n\nZal ik beginnen met het uitwerken van de executive summary op basis van je bedrijfsprofiel?"
    //     }
    // ];

    // const capabilities = [
    //     {
    //         id: 'analysis',
    //         icon: <FileSearch className="w-6 h-6" />,
    //         title: "Document Analyse",
    //         description: "Analyseert complexe aanbestedingsdocumenten in seconden",
    //         details: "Procy leest alle documenten, van technische specificaties tot juridische voorwaarden, en geeft je een duidelijke samenvatting van wat belangrijk is voor jouw bedrijf.",
    //         features: ["PDF analyse", "Technische specificaties", "Juridische voorwaarden", "Budget extractie", "Deadline tracking", "Risico-analyse"]
    //     },
    //     {
    //         id: 'offerte',
    //         icon: <PenTool className="w-6 h-6" />,
    //         title: "Offerte Opstelling", 
    //         description: "Helpt bij het schrijven van winnende offertes",
    //         details: "Van structuur tot inhoud - Procy kent de best practices voor aanbestedingen en helpt je een professionele offerte op te stellen die opvalt.",
    //         features: ["Template generatie", "Prijs berekeningen", "Technische beschrijvingen", "Referentie integratie", "Compliance check", "Deadline management"]
    //     },
    //     {
    //         id: 'research',
    //         icon: <Search className="w-6 h-6" />,
    //         title: "Markt Research",
    //         description: "Onderzoekt concurrenten en markttrends",
    //         details: "Krijg inzicht in wie er meedoet, wat hun sterke punten zijn en hoe je je onderscheidt. Procy analyseert historische data om je strategie te verbeteren.",
    //         features: ["Concurrent analyse", "Historische prijzen", "Win-rate statistieken", "Markttrends", "Strategie tips", "SWOT analyse"]
    //     },
    //     {
    //         id: 'compliance',
    //         icon: <Shield className="w-6 h-6" />,
    //         title: "Compliance Check",
    //         description: "Controleert of je voldoet aan alle vereisten",
    //         details: "Mis nooit meer een vereiste. Procy checkt of je offerte compleet is en alle verplichte documenten bevat voordat je indient.",
    //         features: ["Vereisten check", "Document validatie", "Certificering verificatie", "Deadline waarschuwingen", "Completeness score", "Submissie tips"]
    //     }
    // ];

    const useCases = [
        {
            id: 'offerte',
            label: 'Offerte schrijven',
            description: 'Stap-voor-stap hulp bij het opstellen van professionele offertes',
            example: "Maak een offerte voor de renovatie van een schoolgebouw met duurzame materialen"
        },
        {
            id: 'analyse',
            label: 'Document analyse',
            description: 'Snelle analyse van complexe aanbestedingsdocumenten',
            example: "Analyseer de technische specificaties van dit IT-infrastructuur project"
        },
        {
            id: 'strategie',
            label: 'Strategie advies',
            description: 'Strategische aanbevelingen voor het winnen van contracten',
            example: "Wat is de beste benadering voor deze energiebesparende renovatie?"
        },
        {
            id: 'research',
            label: 'Markt- en concurrentieonderzoek',
            description: 'Wie wint wat, voor welke bedragen, in jouw sector en regio',
            example: "Wie zijn mijn belangrijkste concurrenten in de bouwsector in Vlaanderen?"
        }
    ];

    // const quickStats = [
    //     { label: 'Documenten geanalyseerd', value: '50.000+', icon: <FileText className="w-5 h-5" /> },
    //     { label: 'Offertes ondersteund', value: '2.847', icon: <PenTool className="w-5 h-5" /> },
    //     { label: 'Gemiddelde tijdsbesparing', value: '75%', icon: <Clock className="w-5 h-5" /> },
    //     { label: 'Succes rate verbetering', value: '+40%', icon: <TrendingUp className="w-5 h-5" /> }
    // ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-800 pt-25">

            {/* Hero Section */}
            <section className="pt-12 pb-8 px-4">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-12">
                        <h1 className="mt-2 inline-block bg-gradient-to-br from-astral-700 to-astral-500 bg-clip-text py-2 text-4xl font-bold tracking-tighter text-transparent sm:text-6xl md:text-6xl dark:from-astral-400 dark:to-astral-300 mb-8">
                            Ontmoet Procy
                        </h1>
                        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto mb-8">
                            Je persoonlijke AI assistent voor publieke aanbestedingen. <br></br>
                            Procy doorzoekt live de volledige databank van Belgische aanbestedingen en gunningen —
                            vraag naar vergelijkbare opdrachten, marktprijzen of wie het meestal wint, en krijg antwoorden
                            met bronvermelding in plaats van een inschatting.
                        </p>

                        {/* Quick Action Buttons */}
                        {/* <div className="flex flex-wrap justify-center gap-4 mb-8">
                            <Button variant="primary" className="group">
                                <MessageSquare className="w-4 h-4 mr-2" />
                                Chat met Procy
                                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                            </Button>
                            <Button variant="secondary">
                                <Play className="w-4 h-4 mr-2" />
                                Bekijk demo
                            </Button>
                        </div> */}


                        {/* Interactive Chat Demo */}
                        <div className="max-w-6xl mx-auto">
                            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-800 overflow-hidden">
                                {/* Demo Header */}
                                <div className="p-6 border-b border-gray-200 dark:border-gray-800 bg-gradient-to-r from-astral-50 to-blue-50 dark:from-astral-900/20 dark:to-blue-900/20">
                                    <div className="flex items-center justify-between mb-6">
                                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Procy in actie</h3>

                                    </div>

                                    {/* Demo Tabs */}
                                    <div className="flex flex-wrap gap-2">
                                        {[
                                            { id: 'analysis', label: 'Documenten', icon: FileSearch },
                                            { id: 'chat', label: 'Chat', icon: MessageSquare },

                                            { id: 'offerte', label: 'Offerte Helper', icon: PenTool },
                                        ].map(tab => (
                                            <button
                                                key={tab.id}
                                                onClick={() => setActiveDemo(tab.id)}
                                                className={`flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeDemo === tab.id
                                                    ? 'bg-astral-600 text-white shadow-md'
                                                    : 'bg-white dark:bg-slate-800 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-slate-700 border border-gray-200 dark:border-gray-700'
                                                    }`}
                                            >
                                                <tab.icon className="w-4 h-4 mr-2" />
                                                {tab.label}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Demo Content */}
                                <div className="p-6">
                                    {activeDemo === 'chat' && (
                                        <div className="space-y-6">
                                            <h4 className="text-lg font-semibold text-gray-900 dark:text-white">Chat</h4>
                                            <div className="bg-gray-50 dark:bg-slate-800 rounded-xl p-4 max-h-96 overflow-y-auto space-y-4">
                                                {mockChatMessages.map((message, index) => (
                                                    <div key={index} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                                        <div className={`max-w-[80%] p-4 rounded-2xl ${message.role === 'user'
                                                            ? 'bg-astral-600 text-white'
                                                            : 'bg-white dark:bg-slate-700 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-600'
                                                            }`}>
                                                            <p className="whitespace-pre-line text-sm">{message.content}</p>
                                                            <div className="text-xs text-gray-500 mt-2">{message.timestamp}</div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                            <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                                                <div className="flex items-center space-x-3">
                                                    <input
                                                        type="text"
                                                        placeholder="Stel een vraag over aanbestedingen..."
                                                        className="flex-1 bg-white dark:bg-slate-700 border border-gray-300 dark:border-gray-600 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-astral-500"
                                                        disabled
                                                    />
                                                    <button className="p-3 bg-astral-600 text-white rounded-xl hover:bg-astral-700 transition-colors disabled:opacity-50" disabled>
                                                        <RiSendPlaneLine className="w-5 h-5" />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {activeDemo === 'analysis' && (
                                        <div className="space-y-6">
                                            <h4 className="text-lg font-semibold text-gray-900 dark:text-white">Document analyse</h4>
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                <div className="bg-gray-50 dark:bg-slate-800 rounded-xl p-4">
                                                    <h5 className="font-medium text-gray-900 dark:text-white mb-3">Geüploade documenten</h5>
                                                    <div className="space-y-3">
                                                        {[
                                                            { name: 'Technische_specificaties.pdf', size: '2.4 MB', status: 'Geanalyseerd', confidence: '98%' },
                                                            { name: 'Bestekstekeningen.dwg', size: '15.8 MB', status: 'Bezig...', confidence: '—' },
                                                            { name: 'Milieuvergunning.pdf', size: '1.2 MB', status: 'Geanalyseerd', confidence: '95%' }
                                                        ].map((doc, index) => (
                                                            <div key={index} className="flex items-center justify-between p-3 bg-white dark:bg-slate-700 rounded-lg border border-gray-200 dark:border-gray-600">
                                                                <div className="flex items-center">
                                                                    <FileText className="w-5 h-5 text-blue-500 mr-3" />
                                                                    <div>
                                                                        <div className="font-medium text-sm text-gray-900 dark:text-white">{doc.name}</div>
                                                                        <div className="text-xs text-gray-500">{doc.size}</div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                                <div className="bg-gray-50 dark:bg-slate-800 rounded-xl p-4">
                                                    <h5 className="font-medium text-gray-900 dark:text-white mb-3">Analyse</h5>
                                                    <div className="space-y-4">
                                                        <div className="p-3 bg-white dark:bg-slate-700 rounded-lg">
                                                            <div className="text-sm font-medium text-gray-900 dark:text-white mb-1">Budget extractie</div>
                                                            <div className="text-lg font-bold text-green-600">€2.850.000</div>
                                                            <div className="text-xs text-gray-500">Excl. BTW, 18 maanden looptijd</div>
                                                        </div>
                                                        <div className="p-3 bg-white dark:bg-slate-700 rounded-lg">
                                                            <div className="text-sm font-medium text-gray-900 dark:text-white mb-1">Compliance score</div>
                                                            <div className="text-lg font-bold text-blue-600">94%</div>
                                                            <div className="text-xs text-gray-500">Voldoet aan alle hoofdvereisten</div>
                                                        </div>
                                                        <div className="p-3 bg-white dark:bg-slate-700 rounded-lg">
                                                            <div className="text-sm font-medium text-gray-900 dark:text-white mb-1">Match score</div>
                                                            <div className="text-lg font-bold text-astral-600">87%</div>
                                                            <div className="text-xs text-gray-500">Sterke match met bedrijfsprofiel</div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {activeDemo === 'offerte' && (
                                        <div className="space-y-6">
                                            <h4 className="text-lg font-semibold text-gray-900 dark:text-white">Offerte assistent</h4>
                                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                                                {useCases.map(useCase => (
                                                    <button
                                                        key={useCase.id}
                                                        onClick={() => setSelectedUseCase(useCase.id)}
                                                        className={`p-4 rounded-lg text-left transition-all ${selectedUseCase === useCase.id
                                                            ? 'bg-astral-100 dark:bg-astral-900/30 border-2 border-astral-300 dark:border-astral-700'
                                                            : 'bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-slate-700'
                                                            }`}
                                                    >
                                                        <h5 className="font-medium text-gray-900 dark:text-white mb-2">{useCase.label}</h5>
                                                        <p className="text-sm text-gray-600 dark:text-gray-400">{useCase.description}</p>
                                                    </button>
                                                ))}
                                            </div>
                                            <div className="bg-gray-50 dark:bg-slate-800 rounded-xl p-6">
                                                <h5 className="font-medium text-gray-900 dark:text-white mb-4">
                                                    Voorbeeld: {useCases.find(uc => uc.id === selectedUseCase)?.label}
                                                </h5>
                                                <div className="bg-white dark:bg-slate-700 rounded-lg p-4 border-l-4 border-astral-500">
                                                    <p className="text-sm text-gray-700 dark:text-gray-300 italic">
                                                        &quot;{useCases.find(uc => uc.id === selectedUseCase)?.example}&quot;
                                                    </p>
                                                </div>
                                                <div className="mt-4 space-y-2">
                                                    <div className="text-sm font-medium text-gray-900 dark:text-white">Procy&apos;s respons bevat:</div>
                                                    <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                                                        <li className="flex items-center"><CheckCircle className="w-4 h-4 text-green-500 mr-2" />Gestructureerde offerte-opzet</li>
                                                        <li className="flex items-center"><CheckCircle className="w-4 h-4 text-green-500 mr-2" />Relevante technische specificaties</li>
                                                        <li className="flex items-center"><CheckCircle className="w-4 h-4 text-green-500 mr-2" />Pricing guidelines</li>
                                                        <li className="flex items-center"><CheckCircle className="w-4 h-4 text-green-500 mr-2" />Compliance checklist</li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* What Procy can actually look up. Deliberately concrete: these map to
                real queries he runs against the database, not aspirational copy. */}
            <section className="py-16 px-4">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-astral-50 dark:bg-astral-900/30 text-astral-700 dark:text-astral-300 text-sm font-medium mb-4">
                            <Database className="w-4 h-4" />
                            Leest de databank, verzint niets
                        </div>
                        <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">
                            Wat Procy voor je kan opzoeken
                        </h2>
                        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                            Procy stelt zelf zoekopdrachten op en voert ze uit op de databank van Belgische
                            aanbestedingen en gunningen. Elk antwoord verwijst naar echte records — geen
                            samenvatting uit het hoofd van een taalmodel.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <div className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-gray-200 dark:border-gray-800">
                            <div className="flex items-center mb-4">
                                <div className="p-2 bg-astral-100 dark:bg-astral-900/30 rounded-lg">
                                    <Search className="w-6 h-6 text-astral-600 dark:text-astral-400" />
                                </div>
                                <h3 className="text-lg font-semibold ml-3 text-gray-900 dark:text-white">Opdrachten zoeken</h3>
                            </div>
                            <p className="text-gray-600 dark:text-gray-400 mb-4">
                                Zoeken op inhoud, sector, regio, bedrag of deadline — in lopende aanbestedingen
                                én in afgesloten gunningen.
                            </p>
                            <div className="space-y-2">
                                {["Volledige tekst, niet alleen de titel", "CPV-codes en NUTS-regio's", "Deadlines die eraan komen"].map((t) => (
                                    <div key={t} className="flex items-center text-sm">
                                        <CheckCircle className="w-4 h-4 text-green-500 mr-2 shrink-0" />
                                        <span className="text-gray-600 dark:text-gray-400">{t}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-gray-200 dark:border-gray-800">
                            <div className="flex items-center mb-4">
                                <div className="p-2 bg-astral-100 dark:bg-astral-900/30 rounded-lg">
                                    <BarChart3 className="w-6 h-6 text-astral-600 dark:text-astral-400" />
                                </div>
                                <h3 className="text-lg font-semibold ml-3 text-gray-900 dark:text-white">Marktcijfers opvragen</h3>
                            </div>
                            <p className="text-gray-600 dark:text-gray-400 mb-4">
                                Wat wordt er in jouw sector gegund, aan wie, en voor welke bedragen — met de
                                evolutie over de tijd.
                            </p>
                            <div className="space-y-2">
                                {["Gunningen per sector en per regio", "Wie wint er het vaakst", "Bedragen en trends per periode"].map((t) => (
                                    <div key={t} className="flex items-center text-sm">
                                        <CheckCircle className="w-4 h-4 text-green-500 mr-2 shrink-0" />
                                        <span className="text-gray-600 dark:text-gray-400">{t}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-gray-200 dark:border-gray-800">
                            <div className="flex items-center mb-4">
                                <div className="p-2 bg-astral-100 dark:bg-astral-900/30 rounded-lg">
                                    <Building2 className="w-6 h-6 text-astral-600 dark:text-astral-400" />
                                </div>
                                <h3 className="text-lg font-semibold ml-3 text-gray-900 dark:text-white">Organisaties natrekken</h3>
                            </div>
                            <p className="text-gray-600 dark:text-gray-400 mb-4">
                                Opzoeken wat een aanbestedende dienst uitschrijft, of waar een concurrent
                                eerder gewonnen heeft.
                            </p>
                            <div className="space-y-2">
                                {["Profiel van kopers en winnaars", "Geschiedenis per organisatie", "Gekoppeld aan je eigen bedrijfsprofiel"].map((t) => (
                                    <div key={t} className="flex items-center text-sm">
                                        <CheckCircle className="w-4 h-4 text-green-500 mr-2 shrink-0" />
                                        <span className="text-gray-600 dark:text-gray-400">{t}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* The opt-in deep comparison. Honest about the wait, because it is
                        the reason the feature is a button instead of automatic. */}
                    <div className="mt-8 rounded-xl border border-astral-200 dark:border-astral-900/50 bg-gradient-to-br from-astral-50 to-white dark:from-astral-950/40 dark:to-slate-900 p-6 sm:p-8">
                        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                            <div className="p-3 bg-white dark:bg-slate-900 rounded-lg border border-astral-100 dark:border-astral-900/50 shrink-0 w-fit">
                                <Sparkles className="w-6 h-6 text-astral-600 dark:text-astral-400" />
                            </div>
                            <div>
                                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                                    Vergelijkbare gunningen, met uitleg
                                </h3>
                                <p className="text-gray-600 dark:text-gray-400">
                                    Bij elke aanbesteding kun je Procy de gunningendatabank laten doorzoeken naar
                                    opdrachten die er echt op lijken. Hij zoekt met eigen zoektermen, leest wat hij
                                    vindt en schrijft per resultaat op waaróm het lijkt — inhoudelijk, niet omdat
                                    de CPV-code toevallig gelijk is. Dat kost ongeveer anderhalve minuut, dus je
                                    start het zelf; daarna staat het er meteen.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Benefits Section */}
            <section className="py-16 px-4 bg-gradient-to-br from-astral-50 to-blue-50 dark:from-astral-950/50 dark:to-blue-950/50">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">
                            Waarom kiezen voor Procy?
                        </h2>
                        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                            Ontdek hoe Procy je aanbestedingsproces transformeert en je kansen op succes vergroot.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {/* Belgium-specific AI */}
                        {/* <div className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-gray-200 dark:border-gray-800 hover:shadow-lg transition-all duration-300">
                            <div className="flex items-center mb-4">
                                <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                                    <MapPin className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                                </div>
                                <h3 className="text-lg font-semibold ml-3 text-gray-900 dark:text-white">België-specifieke AI</h3>
                            </div>
                            <p className="text-gray-600 dark:text-gray-400 mb-4">
                                Getraind op Belgische wetgeving, procedures en terminologie voor accurate analyses.
                            </p>
                            <div className="space-y-2">
                                <div className="flex items-center text-sm">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    <span className="text-gray-600 dark:text-gray-400">Belgische aanbestedingswet</span>
                                </div>
                                <div className="flex items-center text-sm">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    <span className="text-gray-600 dark:text-gray-400">CPV-codes en NUTS-regio's</span>
                                </div>
                                <div className="flex items-center text-sm">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    <span className="text-gray-600 dark:text-gray-400">Nederlands & Frans</span>
                                </div>
                            </div>
                        </div> */}

                        {/* 24/7 Availability */}
                        <div className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-gray-200 dark:border-gray-800 hover:shadow-lg transition-all duration-300">
                            <div className="flex items-center mb-4">
                                <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg">
                                    <Clock className="w-6 h-6 text-green-600 dark:text-green-400" />
                                </div>
                                <h3 className="text-lg font-semibold ml-3 text-gray-900 dark:text-white">24/7 Beschikbaar</h3>
                            </div>
                            <p className="text-gray-600 dark:text-gray-400 mb-4">
                                Altijd klaar om je te helpen, of het nu dag of nacht is. Geen wachttijden.
                            </p>
                            <div className="space-y-2">
                                <div className="flex items-center text-sm">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    <span className="text-gray-600 dark:text-gray-400">Instant antwoorden</span>
                                </div>
                                <div className="flex items-center text-sm">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    <span className="text-gray-600 dark:text-gray-400">Geen human support nodig</span>
                                </div>
                                <div className="flex items-center text-sm">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    <span className="text-gray-600 dark:text-gray-400">Weekend & avond hulp</span>
                                </div>
                            </div>
                        </div>

                        {/* Learning & Improving */}
                        {/* <div className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-gray-200 dark:border-gray-800 hover:shadow-lg transition-all duration-300">
                            <div className="flex items-center mb-4">
                                <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                                    <Brain className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                                </div>
                                <h3 className="text-lg font-semibold ml-3 text-gray-900 dark:text-white">Leert & Verbetert</h3>
                            </div>
                            <p className="text-gray-600 dark:text-gray-400 mb-4">
                                Hoe meer je Procy gebruikt, hoe beter hij wordt in het helpen van jouw specifieke business.
                            </p>
                            <div className="space-y-2">
                                <div className="flex items-center text-sm">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    <span className="text-gray-600 dark:text-gray-400">Personalized responses</span>
                                </div>
                                <div className="flex items-center text-sm">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    <span className="text-gray-600 dark:text-gray-400">Sector expertise</span>
                                </div>
                                <div className="flex items-center text-sm">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    <span className="text-gray-600 dark:text-gray-400">Feedback integration</span>
                                </div>
                            </div>
                        </div> */}

                        {/* Security & Privacy */}
                        <div className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-gray-200 dark:border-gray-800 hover:shadow-lg transition-all duration-300">
                            <div className="flex items-center mb-4">
                                <div className="p-2 bg-red-100 dark:bg-red-900/30 rounded-lg">
                                    <Shield className="w-6 h-6 text-red-600 dark:text-red-400" />
                                </div>
                                <h3 className="text-lg font-semibold ml-3 text-gray-900 dark:text-white">Veilig & Privé</h3>
                            </div>
                            <p className="text-gray-600 dark:text-gray-400 mb-4">
                                Jouw data blijft privé en veilig. GDPR-compliant en gehost in Europa.
                            </p>
                            <div className="space-y-2">
                                <div className="flex items-center text-sm">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    <span className="text-gray-600 dark:text-gray-400">Veilige opslag</span>
                                </div>
                                <div className="flex items-center text-sm">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    <span className="text-gray-600 dark:text-gray-400">GDPR compliance</span>
                                </div>
                                <div className="flex items-center text-sm">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    <span className="text-gray-600 dark:text-gray-400">Europese servers</span>
                                </div>
                            </div>
                        </div>

                        {/* Multilingual Support */}
                        <div className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-gray-200 dark:border-gray-800 hover:shadow-lg transition-all duration-300">
                            <div className="flex items-center mb-4">
                                <div className="p-2 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg">
                                    <Languages className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
                                </div>
                                <h3 className="text-lg font-semibold ml-3 text-gray-900 dark:text-white">Meertalig</h3>
                            </div>
                            <p className="text-gray-600 dark:text-gray-400 mb-4">
                                Communiceer in Nederlands of Frans. Procy begrijpt beide landstalen perfect.
                            </p>
                            <div className="space-y-2">
                                <div className="flex items-center text-sm">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    <span className="text-gray-600 dark:text-gray-400">Nederlandse conversaties</span>
                                </div>
                                <div className="flex items-center text-sm">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    <span className="text-gray-600 dark:text-gray-400">Franse documenten</span>
                                </div>
                                <div className="flex items-center text-sm">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    <span className="text-gray-600 dark:text-gray-400">Automatische detectie</span>
                                </div>
                            </div>
                        </div>

                        {/* Integration Ready */}
                        {/* <div className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-gray-200 dark:border-gray-800 hover:shadow-lg transition-all duration-300">
                            <div className="flex items-center mb-4">
                                <div className="p-2 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg">
                                    <Zap className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
                                </div>
                                <h3 className="text-lg font-semibold ml-3 text-gray-900 dark:text-white">Integratie Klaar</h3>
                            </div>
                            <p className="text-gray-600 dark:text-gray-400 mb-4">
                                Verbind met je bestaande tools en workflows. Van CRM tot projectmanagement.
                            </p>
                            <div className="space-y-2">
                                <div className="flex items-center text-sm">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    <span className="text-gray-600 dark:text-gray-400">Office 365 & Google</span>
                                </div>
                                <div className="flex items-center text-sm">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    <span className="text-gray-600 dark:text-gray-400">CRM systemen</span>
                                </div>
                                <div className="flex items-center text-sm">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    <span className="text-gray-600 dark:text-gray-400">API toegang</span>
                                </div>
                            </div>
                        </div> */}
                    </div>
                </div>
            </section>

            {/* Use Cases Section */}
            {/* <section className="py-16 px-4 bg-white dark:bg-slate-900">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">
                            Praktische toepassingen van Procy
                        </h2>
                        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                            Van documentanalyse tot offerteschrijving - zie hoe Procy jouw workflow verbetert.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {[
                            {
                                title: "Voor Business Development Teams",
                                description: "Identificeer snel de beste kansen en ontwikkel winnende strategieën",
                                scenarios: [
                                    "Analyseer 20+ documenten in minuten in plaats van uren",
                                    "Krijg instant feedback op je offerte-aanpak",
                                    "Benchmarking tegen eerdere winnende offertes",
                                    "Real-time marktintelligentie en pricing guidance"
                                ],
                                icon: <Target className="w-8 h-8" />
                            },
                            {
                                title: "Voor Project Managers",
                                description: "Beheer complexe aanbestedingsprocessen met AI-ondersteuning",
                                scenarios: [
                                    "Automatische deadline tracking en herinneringen",
                                    "Compliance checking voor alle vereiste documenten",
                                    "Template generatie voor veelvoorkomende projecttypes",
                                    "Risico-analyse en mitigation strategieën"
                                ],
                                icon: <Calendar className="w-8 h-8" />
                            },
                            {
                                title: "Voor Technische Teams",
                                description: "Vertaal complexe specificaties naar haalbare oplossingen",
                                scenarios: [
                                    "Extractie van kritieke technische vereisten",
                                    "Suggesties voor alternatieve technische benaderingen",
                                    "Compliance met technische standaarden en certificeringen",
                                    "Integratie met bestaande systemen en processen"
                                ],
                                icon: <Cpu className="w-8 h-8" />
                            },
                            {
                                title: "Voor Sales & Marketing",
                                description: "Creëer overtuigende verhalen en presentaties",
                                scenarios: [
                                    "Ontwikkel unique value propositions per aanbesteding",
                                    "Genereer case studies en referentie materiaal",
                                    "Craft compelling executive summaries",
                                    "Positioning tegen concurrenten en differentiatie"
                                ],
                                icon: <Award className="w-8 h-8" />
                            }
                        ].map((useCase, index) => (
                            <div key={index} className="bg-gray-50 dark:bg-slate-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all duration-300">
                                <div className="flex items-center mb-4">
                                    <div className="p-3 bg-astral-100 dark:bg-astral-900/30 rounded-lg text-astral-600 dark:text-astral-400 mr-4">
                                        {useCase.icon}
                                    </div>
                                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white">{useCase.title}</h3>
                                </div>
                                <p className="text-gray-600 dark:text-gray-400 mb-4">{useCase.description}</p>
                                <div className="space-y-3">
                                    {useCase.scenarios.map((scenario, idx) => (
                                        <div key={idx} className="flex items-start">
                                            <Lightbulb className="w-4 h-4 text-yellow-500 mr-3 mt-0.5 flex-shrink-0" />
                                            <span className="text-sm text-gray-600 dark:text-gray-400">{scenario}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section> */}

            {/* Success Stories */}
            {/* <section className="py-16 px-4 bg-gradient-to-br from-gray-50 via-white to-astral-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-800">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">
                            Wat zeggen onze gebruikers over Procy?
                        </h2>
                        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                            Ontdek hoe Procy bedrijven helpt efficiënter te werken en meer contracten te winnen.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            {
                                company: "TechConstruct BV",
                                sector: "Bouw & IT",
                                result: "75% minder tijd aan documentanalyse",
                                quote: "Procy analyseert in 5 minuten wat ons team eerder 4 uur kostte. We kunnen nu veel meer aanbestedingen bekijken en hebben onze win-rate verhoogd.",
                                avatar: "TC",
                                name: "Emma Janssens",
                                position: "Business Development Manager",
                                metrics: ["4 uur → 5 min", "300% meer offertes", "45% hogere win-rate"]
                            },
                            {
                                company: "EcoSolutions",
                                sector: "Duurzame Energie",
                                result: "€3.2M extra omzet door Procy",
                                quote: "De AI helpt ons de perfecte balans te vinden tussen technische excellentie en commerciële haalbaarheid. Onze offertes zijn veel sterker geworden.",
                                avatar: "ES",
                                name: "Thomas De Smet", 
                                position: "Technical Director",
                                metrics: ["€3.2M omzet", "2x sneller offreren", "95% compliance"]
                            },
                            {
                                company: "Innovation Partners",
                                sector: "Consultancy",
                                result: "Procy = onze geheime wapen",
                                quote: "Als kleine consultancy kunnen we nu concurreren met de grote spelers. Procy geeft ons inzichten die normaal alleen beschikbaar zijn voor bedrijven met grote teams.",
                                avatar: "IP",
                                name: "Sophie Dubois",
                                position: "Managing Partner",
                                metrics: ["5x meer leads", "Klein team, grote impact", "Expert-level analyses"]
                            }
                        ].map((testimonial, index) => (
                            <div key={index} className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-all duration-300">
                                <div className="flex items-center mb-4">
                                    <div className="w-12 h-12 bg-astral-100 dark:bg-astral-900/30 rounded-full flex items-center justify-center text-astral-600 dark:text-astral-400 font-bold mr-4">
                                        {testimonial.avatar}
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-gray-900 dark:text-white">{testimonial.company}</h3>
                                        <p className="text-sm text-gray-600 dark:text-gray-400">{testimonial.sector}</p>
                                    </div>
                                </div>
                                
                                <div className="mb-4">
                                    <div className="text-xl font-bold text-green-600 dark:text-green-400 mb-2">
                                        {testimonial.result}
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                        {testimonial.metrics.map((metric, idx) => (
                                            <span key={idx} className="px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 text-xs rounded-full">
                                                {metric}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <blockquote className="text-gray-600 dark:text-gray-400 italic mb-4">
                                    "{testimonial.quote}"
                                </blockquote>

                                <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                                    <div className="text-sm">
                                        <div className="font-medium text-gray-900 dark:text-white">{testimonial.name}</div>
                                        <div className="text-gray-600 dark:text-gray-400">{testimonial.position}</div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section> */}

            {/* CTA Section */}
            <section className="py-16 px-4 bg-gradient-to-br from-astral-600 to-blue-700 text-white">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-3xl md:text-4xl font-bold mb-6">
                        Verhoog je winrate met Procy
                    </h2>
                    <p className="text-xl mb-8 text-astral-100">
                        Snellere analyse, betere offertes, meer gewonnen contracten.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link href="/contact">
                            <Button variant="secondary" className="group bg-white text-astral-600 hover:bg-gray-100">
                                <Play className="w-5 h-5 mr-2" />
                                Start gratis demo
                                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                            </Button>
                        </Link>
                        <Link href="/pricing">

                            <Button variant="ghost" className="border-white text-white hover:bg-white/10">
                                <Eye className="w-5 h-5 mr-2" />
                                Bekijk tarieven
                            </Button>
                        </Link>
                    </div>

                    {/* <div className="mt-8 text-sm text-astral-200">
                        7 dagen gratis proberen • Geen kredietkaart vereist • Direct toegang tot alle functies
                    </div> */}
                </div>
            </section>

            {/* FAQ Section */}
            <section className="py-16 px-4 bg-white dark:bg-slate-900">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">
                            Veelgestelde vragen over Procy
                        </h2>
                        <p className="text-lg text-gray-600 dark:text-gray-400">
                            Alles wat je wilt weten over jouw nieuwe AI assistent.
                        </p>
                    </div>

                    <div className="space-y-6">
                        {[
                            {
                                question: "Waar haalt Procy zijn cijfers vandaan?",
                                answer: "Uit onze eigen databank van Belgische aanbestedingen en gunningen. Procy doorzoekt die live tijdens het gesprek: hij zoekt zelf, verfijnt zijn zoekopdracht en baseert zijn antwoord op wat hij effectief terugvindt. Elke opdracht of gunning die hij noemt is een echt dossier met een link, zodat je het zelf kan nakijken. Vindt hij niets, dan zegt hij dat — hij verzint geen resultaten."
                            },
                            {
                                question: "Hoe intelligent is Procy vergeleken met ChatGPT?",
                                answer: "Procy is specifiek getraind voor overheidsopdrachten en kent alle relevante wetgeving, procedures en terminologie. Terwijl ChatGPT algemene kennis heeft, is Procy gespecialiseerd in overheidsopdrachten en kan veel nauwkeurigere en relevantere antwoorden geven voor dit domein."
                            },
                            {
                                question: "Hoe veilig zijn mijn documenten bij Procy?",
                                answer: "Alle documenten worden versleuteld opgeslagen op Europese servers. Procy is GDPR-compliant en jouw data wordt nooit gedeeld met derden of gebruikt om andere klanten te helpen. Je kunt documenten ook automatisch laten verwijderen na een bepaalde periode."
                            },
                            {
                                question: "Werkt Procy ook voor kleinere bedrijven?",
                                answer: "Absoluut! Procy is juist waardevol voor kleinere bedrijven omdat het hen toegang geeft tot expertise die normaal alleen grote bedrijven hebben. De AI assistent compenseert het gebrek aan gespecialiseerde medewerkers en maakt kleine teams veel efficiënter."
                            },
                        ].map((faq, index) => (
                            <div key={index} className="bg-gray-50 dark:bg-slate-800 rounded-lg p-6 hover:shadow-md transition-all duration-300">
                                <h3 className="text-lg font-semibold mb-3 text-gray-900 dark:text-white">
                                    {faq.question}
                                </h3>
                                <p className="text-gray-600 dark:text-gray-400">
                                    {faq.answer}
                                </p>
                            </div>
                        ))}
                    </div>

                    {/* <div className="text-center mt-12">
                        <p className="text-gray-600 dark:text-gray-400 mb-4">
                            Meer vragen? Procy kan ze beantwoorden!
                        </p>
                        <Button href="/contact" variant="secondary">
                            <MessageSquare className="w-4 h-4 mr-2" />
                            Start een gesprek
                        </Button>
                    </div> */}
                </div>
            </section>

            {/* Capabilities Section */}
            {/* <section className="py-16 px-4 bg-white dark:bg-slate-900">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">
                            Wat kan Procy allemaal voor je doen?
                        </h2>
                        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                            Procy is speciaal getraind voor aanbestedingen en begrijpt de complexiteit van overheidsopdrachten.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {capabilities.map((capability, index) => (
                            <div key={index} className="group">
                                <div className="bg-gray-50 dark:bg-slate-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-all duration-300 h-full">
                                    <div className="flex items-center mb-4">
                                        <div className="p-3 bg-astral-100 dark:bg-astral-900/30 rounded-lg text-astral-600 dark:text-astral-400 mr-4">
                                            {capability.icon}
                                        </div>
                                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">{capability.title}</h3>
                                    </div>
                                    <p className="text-gray-600 dark:text-gray-400">{capability.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section> */}
            <section className="py-8 px-4 bg-gradient-to-r from-gray-100 to-astral-100 dark:from-slate-800 dark:to-slate-700">
                <div className="max-w-6xl mx-auto">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                        <div>
                            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                                Geen tijd om alle documenten door te nemen?
                            </h3>
                            <p className="text-gray-600 dark:text-gray-400">
                                Procy leest alles voor je en geeft je precies de inzichten die je nodig hebt om te winnen
                            </p>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-3">
                            <Link href="/pricing">
                                <Button variant="primary">
                                    <Target className="w-4 h-4 mr-2" />
                                    Start vandaag
                                </Button>
                            </Link>
                            <div className="text-center">
                                <div className="text-sm text-gray-600 dark:text-gray-400">Managed plan:</div>
                                <div className="text-xl font-bold text-gray-900 dark:text-white">€100<span className="text-sm font-normal">/maand</span></div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}