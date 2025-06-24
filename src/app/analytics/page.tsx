import { Button } from '@/components/Button';
import { RiArrowRightLine } from '@remixicon/react';
import { Award, CheckCircle, DollarSign, Search, TrendingUp, Users } from 'lucide-react';
import Link from 'next/link';
import { Logo } from '../../../public/Logo';

export default function AnalysePage() {
    // Mock analytics data
    const mockAnalyticsData = [
        { winnaar: "Bouwco BV", project: "Stationsrenovatie", organisatie: "NMBS", waarde: "€750.000", sector: "Bouw" },
        { winnaar: "TechSys NV", project: "IT infrastructuur", organisatie: "Stad Gent", waarde: "€320.000", sector: "IT" },
        { winnaar: "GreenEnergy", project: "Zonnepanelen", organisatie: "UGent", waarde: "€1.200.000", sector: "Energie" },
        { winnaar: "SafetyFirst", project: "Beveiliging", organisatie: "FOD Justitie", waarde: "€180.000", sector: "Diensten" },
        { winnaar: "CleanCorp", project: "Schoonmaak", organisatie: "Vlaams Parlement", waarde: "€95.000", sector: "Diensten" }
    ];

    const insights = [
        {
            icon: <TrendingUp className="w-6 h-6" />,
            title: "Markttrends",
            description: "Identificeer groeiende sectoren en nieuwe kansen in de markt"
        },
        {
            icon: <Users className="w-6 h-6" />,
            title: "Concurrentie-analyse",
            description: "Zie wie de meeste contracten wint en leer van hun aanpak"
        },
        {
            icon: <DollarSign className="w-6 h-6" />,
            title: "Waardeanalyse",
            description: "Begrijp prijsstellingen en contractwaardes in jouw sector"
        },
        {
            icon: <Award className="w-6 h-6" />,
            title: "Winnende strategieën",
            description: "Ontdek patronen in succesvolle aanbestedingen"
        }
    ];

    const analysisFeatures = [
        "Filtering op organisatie, winnaar, sector en periode",
        "Contractwaarde analyse en trends over tijd",
        "Concurrentie-inzichten per sector",
        "Geografische verdeling van aanbestedingen",
        "Historische performance tracking",
        "Export mogelijkheden voor verdere analyse",
        "Automatische rapportage en insights",
        "Benchmarking tegen marktgemiddeldes"
    ];

    const topWinners = [
        { naam: "Bouwco BV", aantalContracten: 23, totaleWaarde: "€12.5M", sector: "Bouw" },
        { naam: "TechSolutions", aantalContracten: 18, totaleWaarde: "€8.2M", sector: "IT" },
        { naam: "ServicePro", aantalContracten: 15, totaleWaarde: "€5.8M", sector: "Diensten" },
        { naam: "GreenEnergy", aantalContracten: 12, totaleWaarde: "€15.3M", sector: "Energie" }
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
                            Gunning analyse
                        </h1>
                        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto mb-8">
                            Krijg diepgaand inzicht in toegekende aanbestedingen. Ontdek trends, analyseer concurrenten
                            en verbeter je strategie met data-gedreven inzichten.
                        </p>
                    </div>

                    {/* Interactive Analytics Demo */}
                    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-800 overflow-hidden mb-16">
                        {/* Analytics Header */}
                        <div className="p-6 border-b border-gray-200 dark:border-gray-800 bg-gradient-to-r from-astral-50 to-blue-50 dark:from-astral-900/20 dark:to-blue-900/20">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Gunning analyse dashboard</h3>
                                <div className="flex items-center space-x-3">
                                    <select className="text-sm border border-gray-300 dark:border-gray-600 rounded-md px-3 py-1 bg-white dark:bg-slate-800">
                                        <option>Laatste 12 maanden</option>
                                        <option>Laatste 6 maanden</option>
                                        <option>Dit jaar</option>
                                    </select>
                                    <button className="text-sm px-3 py-1 bg-astral-100 dark:bg-astral-900/30 text-astral-700 dark:text-astral-300 rounded-md hover:bg-astral-200 dark:hover:bg-astral-800 transition-colors">
                                        Exporteer
                                    </button>
                                </div>
                            </div>

                            {/* Quick Stats */}
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                <div className="text-center p-3 bg-white dark:bg-slate-800 rounded-lg">
                                    <div className="text-2xl font-bold text-astral-600 dark:text-astral-400">1,247</div>
                                    <div className="text-xs text-gray-500 dark:text-gray-400">Totaal contracten</div>
                                </div>
                                <div className="text-center p-3 bg-white dark:bg-slate-800 rounded-lg">
                                    <div className="text-2xl font-bold text-green-600">€2.1B</div>
                                    <div className="text-xs text-gray-500 dark:text-gray-400">Totale waarde</div>
                                </div>
                                <div className="text-center p-3 bg-white dark:bg-slate-800 rounded-lg">
                                    <div className="text-2xl font-bold text-blue-600">486</div>
                                    <div className="text-xs text-gray-500 dark:text-gray-400">Unieke winnaars</div>
                                </div>
                                <div className="text-center p-3 bg-white dark:bg-slate-800 rounded-lg">
                                    <div className="text-2xl font-bold text-purple-600">23</div>
                                    <div className="text-xs text-gray-500 dark:text-gray-400">Sectoren actief</div>
                                </div>
                            </div>
                        </div>

                        {/* Filters */}
                        <div className="p-4 border-b border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-slate-800">
                            <div className="flex items-center gap-4 flex-wrap">
                                <div className="flex items-center space-x-2">
                                    <Search className="w-4 h-4 text-gray-400" />
                                    <input
                                        type="text"
                                        placeholder="Zoek gunningen..."
                                        className="text-sm border border-gray-300 dark:border-gray-600 rounded-md px-3 py-1 bg-white dark:bg-slate-700"
                                    />
                                </div>
                                <select className="text-sm border border-gray-300 dark:border-gray-600 rounded-md px-3 py-1 bg-white dark:bg-slate-700">
                                    <option>Alle sectoren</option>
                                    <option>Bouw</option>
                                    <option>IT</option>
                                    <option>Energie</option>
                                    <option>Diensten</option>
                                </select>
                                <select className="text-sm border border-gray-300 dark:border-gray-600 rounded-md px-3 py-1 bg-white dark:bg-slate-700">
                                    <option>Alle organisaties</option>
                                    <option>Stad Gent</option>
                                    <option>NMBS</option>
                                    <option>FOD Justitie</option>
                                </select>
                                <button className="text-sm px-3 py-1 bg-gray-100 dark:bg-slate-600 text-gray-700 dark:text-gray-300 rounded-md hover:bg-gray-200 dark:hover:bg-slate-500 transition-colors">
                                    Reset filters
                                </button>
                            </div>
                        </div>

                        {/* Main Analytics Table */}
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="bg-gray-50 dark:bg-slate-800 border-b border-gray-200 dark:border-gray-700">
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Winnaar</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Project</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Organisatie</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Sector</th>
                                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Waarde</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                                    {mockAnalyticsData.map((row, index) => (
                                        <tr key={index} className="hover:bg-gray-50 dark:hover:bg-slate-800 cursor-pointer transition-colors">
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="font-medium text-gray-900 dark:text-white">{row.winnaar}</div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="text-gray-900 dark:text-white">{row.project}</div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="text-gray-600 dark:text-gray-400">{row.organisatie}</div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className="px-2 py-1 text-xs font-medium bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-full">
                                                    {row.sector}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-right">
                                                <div className="font-medium text-gray-900 dark:text-white">{row.waarde}</div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        <div className="p-4 bg-gray-50 dark:bg-slate-800 text-center">
                            <button className="text-sm text-astral-600 dark:text-astral-400 hover:text-astral-700 dark:hover:text-astral-300 font-medium">
                                Bekijk alle 1,247 gunningen →
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Insights Section */}
            <section className="py-20 px-4 bg-white dark:bg-slate-900">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">
                            Krachtige inzichten voor betere strategieën
                        </h2>
                        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                            Ontdek trends en patronen die je helpen om competitiever te worden in de aanbestedingsmarkt.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
                        {insights.map((insight, index) => (
                            <div key={index} className="text-center p-6 rounded-xl bg-gradient-to-br from-astral-50 to-blue-50 dark:from-astral-900/20 dark:to-blue-900/20 border border-astral-100 dark:border-astral-800">
                                <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-astral-100 dark:bg-astral-800 text-astral-600 dark:text-astral-400 mb-4">
                                    {insight.icon}
                                </div>
                                <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">{insight.title}</h3>
                                <p className="text-gray-600 dark:text-gray-400">{insight.description}</p>
                            </div>
                        ))}
                    </div>

                    {/* Top Winners */}
                    <div className="bg-gradient-to-br from-gray-50 to-white dark:from-slate-800 dark:to-slate-900 rounded-2xl p-8 border border-gray-200 dark:border-gray-700">
                        <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
                            Top winnaars laatste 12 maanden
                        </h3>
                        <div className="space-y-4">
                            {topWinners.map((winner, index) => (
                                <div key={index} className="flex items-center justify-between p-4 bg-white dark:bg-slate-800 rounded-lg border border-gray-100 dark:border-gray-700">
                                    <div className="flex items-center space-x-4">
                                        <div className="w-8 h-8 rounded-full bg-astral-100 dark:bg-astral-800 flex items-center justify-center text-astral-600 dark:text-astral-400 font-bold">
                                            {index + 1}
                                        </div>
                                        <div>
                                            <h4 className="font-semibold text-gray-900 dark:text-white">{winner.naam}</h4>
                                            <p className="text-sm text-gray-500 dark:text-gray-400">{winner.sector}</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="font-semibold text-gray-900 dark:text-white">{winner.totaleWaarde}</div>
                                        <div className="text-sm text-gray-500 dark:text-gray-400">{winner.aantalContracten} contracten</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Features List */}
            <section className="py-20 px-4">
                <div className="max-w-4xl mx-auto">
                    <div className="bg-gradient-to-br from-white to-gray-50 dark:from-slate-900 dark:to-slate-800 rounded-2xl p-8 border border-gray-200 dark:border-gray-700">
                        <h3 className="text-2xl font-bold mb-6 text-center text-gray-900 dark:text-white">
                            Geavanceerde analysemogelijkheden
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {analysisFeatures.map((feature, index) => (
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
                        Geavanceerde analyses vanaf €189/maand
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400 mb-6">
                        Krijg toegang tot uitgebreide concurrentie-analyses en marktinzichten.
                    </p>
                    <div className="bg-gradient-to-br from-astral-50 to-blue-50 dark:from-astral-900/20 dark:to-blue-900/20 rounded-xl p-6 border border-astral-100 dark:border-astral-800">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                            <div>
                                <div className="text-2xl font-bold text-astral-600 dark:text-astral-400">1000+</div>
                                <div className="text-sm text-gray-600 dark:text-gray-400">Gunningen geanalyseerd</div>
                            </div>
                            <div>
                                <div className="text-2xl font-bold text-astral-600 dark:text-astral-400">23</div>
                                <div className="text-sm text-gray-600 dark:text-gray-400">Actieve sectoren</div>
                            </div>
                            <div>
                                <div className="text-2xl font-bold text-astral-600 dark:text-astral-400">📊</div>
                                <div className="text-sm text-gray-600 dark:text-gray-400">Export mogelijkheden</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 px-4 bg-gradient-to-br from-astral-50 to-blue-50 dark:from-astral-900/20 dark:to-blue-900/20">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">
                        Klaar om de markt te analyseren?
                    </h2>
                    <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
                        Start vandaag nog met geavanceerde analyses en krijg de inzichten die je nodig hebt om te winnen.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
                        <Button href="/contact" variant="primary" size="lg">
                            Start met analyses
                            <RiArrowRightLine className="w-5 h-5 ml-2" />
                        </Button>
                        <Button href="/pricing" variant="secondary" size="lg">
                            Bekijk alle tarieven
                        </Button>
                    </div>

                    <div className="bg-white dark:bg-slate-800 rounded-lg p-4 max-w-md mx-auto border border-gray-200 dark:border-gray-700">
                        <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">Team plan vanaf:</div>
                        <div className="text-2xl font-bold text-gray-900 dark:text-white">€189<span className="text-lg font-normal text-gray-500">/maand</span></div>
                        <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                            Direct toegang • Maandelijks opzegbaar • Inclusief analyses
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}