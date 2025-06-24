import { Button } from '@/components/Button';
import { RiArrowRightLine, RiStarLine } from '@remixicon/react';
import { CheckCircle, Target, TrendingUp, Users, Zap } from 'lucide-react';
import Link from 'next/link';
import { Logo } from '../../../public/Logo';

export default function AanbevelingenPage() {
    // Mock data for recommendations
    const fakeRecommendations = [
        {
            id: "pub-001",
            title: "Renovatie van gemeentelijk administratief centrum",
            organisation: "Stad Gent",
            deadline: 5,
            match: 92,
            sector: "Bouwwerkzaamheden",
            estimatedValue: "€750.000",
            region: "Vlaams Gewest",
            isNew: true
        },
        {
            id: "pub-002",
            title: "Heraanleg van fietsinfrastructuur in stadscentrum",
            organisation: "Stad Antwerpen",
            deadline: 12,
            match: 87,
            sector: "Bouwwerkzaamheden",
            estimatedValue: "€320.000",
            region: "Vlaams Gewest",
            isNew: false
        },
        {
            id: "pub-003",
            title: "Levering en installatie van duurzame verlichtingssystemen",
            organisation: "Provincie Limburg",
            deadline: 18,
            match: 78,
            sector: "Leveringen",
            estimatedValue: "€180.000",
            region: "Vlaams Gewest",
            isNew: true
        }
    ];

    const benefits = [
        {
            icon: <Target className="w-6 h-6" />,
            title: "92% nauwkeurigheid",
            description: "Onze AI analyseert je bedrijfsprofiel en vindt precies de juiste aanbestedingen"
        },
        {
            icon: <Zap className="w-6 h-6" />,
            title: "Real-time updates",
            description: "Krijg direct notificaties wanneer er nieuwe geschikte aanbestedingen zijn"
        },
        {
            icon: <TrendingUp className="w-6 h-6" />,
            title: "Slimme matching",
            description: "Match-percentages helpen je prioriteiten stellen en tijd te besparen"
        },
        {
            icon: <Users className="w-6 h-6" />,
            title: "Persoonlijk profiel",
            description: "Hoe meer je gebruikt, hoe beter de aanbevelingen worden"
        }
    ];

    const features = [
        "AI-gedreven matching op basis van je bedrijfsprofiel",
        "Match-percentages voor elke aanbesteding",
        "Automatische filtering op sector, regio en ervaring",
        "Dagelijkse updates met nieuwe kansen",
        "Opslag van interessante aanbestedingen",
        "Deadline notificaties en herinneringen"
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
                        <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-br from-astral-700 via-astral-600 to-astral-700 bg-clip-text text-transparent mb-6">
                            Gepersonaliseerde aanbevelingen
                        </h1>
                        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto mb-8">
                            Laat AI de perfect passende overheidsopdrachten voor jou vinden.
                            Geen tijd meer verspillen aan zoeken - krijg direct de aanbestedingen die bij je bedrijf passen.
                        </p>
                    </div>

                    {/* Interactive Demo */}
                    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-800 overflow-hidden mb-16">
                        <div className="p-6 border-b border-gray-200 dark:border-gray-800">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Aanbevolen voor jou</h3>
                                <div className="flex items-center space-x-2">
                                    <span className="text-sm text-gray-500 dark:text-gray-400">Laatste update:</span>
                                    <span className="text-sm font-medium text-astral-600 dark:text-astral-400">Nu</span>
                                </div>
                            </div>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                                Op basis van je bedrijfsprofiel: Bouwbedrijf, Vlaams Gewest, 15+ jaar ervaring
                            </p>
                        </div>

                        <div className="divide-y divide-gray-200 dark:divide-gray-800">
                            {fakeRecommendations.map((pub, index) => (
                                <div key={index} className="p-6 hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors">
                                    <div className="flex items-start justify-between mb-3">
                                        <div className="flex-1">
                                            <div className="flex items-center space-x-3 mb-2">
                                                <h4 className="font-semibold text-gray-900 dark:text-white line-clamp-1">
                                                    {pub.title}
                                                </h4>
                                                {pub.isNew && (
                                                    <span className="px-2 py-1 text-xs font-medium bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-full">
                                                        Nieuw
                                                    </span>
                                                )}
                                            </div>
                                            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{pub.organisation}</p>
                                            <div className="flex items-center space-x-4 text-xs text-gray-500 dark:text-gray-400">
                                                <span>Sector: {pub.sector}</span>
                                                <span>Waarde: {pub.estimatedValue}</span>
                                                <span>Regio: {pub.region}</span>
                                            </div>
                                        </div>

                                        <div className="text-right ml-6">
                                            <div className="flex items-center space-x-2 mb-2">
                                                <RiStarLine className="w-4 h-4 text-astral-500" />
                                                <span className="text-sm font-semibold text-astral-600 dark:text-astral-400">
                                                    {pub.match}% match
                                                </span>
                                            </div>
                                            <div className="text-xs text-gray-500 dark:text-gray-400">
                                                Deadline: {pub.deadline} dagen
                                            </div>
                                            <div className="mt-2">
                                                <button className="text-xs px-3 py-1 bg-astral-100 dark:bg-astral-900/30 text-astral-700 dark:text-astral-300 rounded-md hover:bg-astral-200 dark:hover:bg-astral-800 transition-colors">
                                                    Bekijk details
                                                </button>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Match indicator */}
                                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                                        <div
                                            className="h-2 rounded-full bg-gradient-to-r from-astral-400 to-astral-600"
                                            style={{ width: `${pub.match}%` }}
                                        ></div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="p-4 bg-gray-50 dark:bg-slate-800 text-center">
                            <button className="text-sm text-astral-600 dark:text-astral-400 hover:text-astral-700 dark:hover:text-astral-300 font-medium">
                                Bekijk alle 47 aanbevelingen →
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Benefits Section */}
            <section className="py-20 px-4 bg-white dark:bg-slate-900">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">
                            Waarom onze aanbevelingen zo effectief zijn
                        </h2>
                        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                            Onze AI-technologie analyseert duizenden aanbestedingen en past ze perfect aan je bedrijfsprofiel aan.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
                        {benefits.map((benefit, index) => (
                            <div key={index} className="text-center p-6 rounded-xl bg-gradient-to-br from-astral-50 to-blue-50 dark:from-astral-900/20 dark:to-blue-900/20 border border-astral-100 dark:border-astral-800">
                                <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-astral-100 dark:bg-astral-800 text-astral-600 dark:text-astral-400 mb-4">
                                    {benefit.icon}
                                </div>
                                <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">{benefit.title}</h3>
                                <p className="text-gray-600 dark:text-gray-400">{benefit.description}</p>
                            </div>
                        ))}
                    </div>

                    {/* Features List */}
                    <div className="bg-gradient-to-br from-gray-50 to-white dark:from-slate-800 dark:to-slate-900 rounded-2xl p-8 border border-gray-200 dark:border-gray-700">
                        <h3 className="text-2xl font-bold mb-6 text-center text-gray-900 dark:text-white">
                            Alles wat je nodig hebt voor slimme aanbestedingen
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {features.map((feature, index) => (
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
                        Aanbevelingen vanaf €89/maand
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400 mb-6">
                        Krijg toegang tot gepersonaliseerde aanbevelingen en mis nooit meer de perfecte aanbesteding.
                    </p>
                    <div className="bg-gradient-to-br from-astral-50 to-blue-50 dark:from-astral-900/20 dark:to-blue-900/20 rounded-xl p-6 border border-astral-100 dark:border-astral-800">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                            <div>
                                <div className="text-2xl font-bold text-astral-600 dark:text-astral-400">92%</div>
                                <div className="text-sm text-gray-600 dark:text-gray-400">Match nauwkeurigheid</div>
                            </div>
                            <div>
                                <div className="text-2xl font-bold text-astral-600 dark:text-astral-400">24/7</div>
                                <div className="text-sm text-gray-600 dark:text-gray-400">Real-time updates</div>
                            </div>
                            <div>
                                <div className="text-2xl font-bold text-astral-600 dark:text-astral-400">∞</div>
                                <div className="text-sm text-gray-600 dark:text-gray-400">Onbeperkt gebruikers</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 px-4 bg-gradient-to-br from-astral-50 to-blue-50 dark:from-astral-900/20 dark:to-blue-900/20">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">
                        Klaar om je perfecte aanbestedingen te vinden?
                    </h2>
                    <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
                        Start vandaag nog met gepersonaliseerde aanbevelingen en mis nooit meer een kans die perfect bij je bedrijf past.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
                        <Button href="/contact" variant="primary" size="lg">
                            Start met aanbevelingen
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
                            Direct toegang • Maandelijks opzegbaar • Inclusief aanbevelingen
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}