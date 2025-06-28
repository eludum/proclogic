"use client";
import { Button } from '@/components/Button';
import { Activity, ArrowDownRight, ArrowRight, ArrowUpRight, BarChart3, CheckCircle, ChevronDown, ChevronUp, DollarSign, Eye, Filter, Globe, LineChart, MapPin, PieChart, Play, Target, TrendingUp, Users } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

export default function AnalysePage() {
    const [activeTab, setActiveTab] = useState('overview');
    const [selectedTimeframe, setSelectedTimeframe] = useState('12m');
    const [showFilters, setShowFilters] = useState(false);
    const [selectedSector, setSelectedSector] = useState('all');
    // const [isPlaying, setIsPlaying] = useState(false);
    const [expandedInsight, setExpandedInsight] = useState<string | null>(null);

    // Mock analytics data with Belgian context
    const mockAnalyticsData = [
        { winnaar: "Bouwco BV", project: "Stationsrenovatie Antwerpen Centraal", organisatie: "NMBS", waarde: "€2.750.000", sector: "Bouw", regio: "Antwerpen", trend: "up", change: "+15%" },
        { winnaar: "TechSys NV", project: "Digitale transformatie", organisatie: "Stad Gent", waarde: "€1.320.000", sector: "IT", regio: "Oost-Vlaanderen", trend: "up", change: "+8%" },
        { winnaar: "GreenEnergy Solutions", project: "Zonnepanelen campus", organisatie: "UGent", waarde: "€3.200.000", sector: "Energie", regio: "Oost-Vlaanderen", trend: "up", change: "+23%" },
        { winnaar: "SafetyFirst Security", project: "Beveiligingssysteem", organisatie: "FOD Justitie", waarde: "€890.000", sector: "Diensten", regio: "Brussel", trend: "down", change: "-5%" },
        { winnaar: "CleanCorp Services", project: "Schoonmaakdiensten", organisatie: "Vlaams Parlement", waarde: "€445.000", sector: "Diensten", regio: "Brussel", trend: "stable", change: "0%" }
    ];

    const sectorData = [
        { sector: "Bouw", count: 1247, value: "€45.2M", growth: "+12%", color: "bg-blue-500" },
        { sector: "IT", count: 892, value: "€32.8M", growth: "+18%", color: "bg-green-500" },
        { sector: "Energie", count: 567, value: "€28.1M", growth: "+25%", color: "bg-yellow-500" },
        { sector: "Diensten", count: 1834, value: "€18.7M", growth: "+8%", color: "bg-purple-500" },
        { sector: "Transport", count: 423, value: "€15.4M", growth: "+6%", color: "bg-red-500" }
    ];

    const insights = [
        {
            id: 'trends',
            icon: <TrendingUp className="w-6 h-6" />,
            title: "Markttrends",
            description: "Ontdek groeiende sectoren en nieuwe kansen",
            details: "Met real-time analyse van alle Belgische aanbestedingen zie je direct welke sectoren groeien. Energie-contracten stegen 25% dit jaar, IT-projecten 18%. Perfect om je strategie aan te passen.",
            features: ["Real-time sector monitoring", "Groeivoorspellingen", "Marktopportuniteiten", "Competitieve insights"]
        },
        {
            id: 'competition',
            icon: <Users className="w-6 h-6" />,
            title: "Concurrentie",
            description: "Zie wie wint en leer van hun aanpak",
            details: "Analyseer welke bedrijven succesvol zijn in jouw sector. Zie hun winnende strategieën, gemiddelde biedingen en geografische focus. Verbeter je eigen kansen.",
            features: ["Concurrent tracking", "Win-rate analyse", "Prijsstrategie insights", "Geografische mapping"]
        },
        {
            id: 'value',
            icon: <DollarSign className="w-6 h-6" />,
            title: "Waardeanalyse",
            description: "Optimaliseer je biedstrategie met data",
            details: "Historische contractwaarden, gemiddelde biedingen per sector en regionale prijsverschillen. Bepaal je optimale biedstrategie met data-gedreven inzichten.",
            features: ["Prijstrend analyse", "Regionale verschillen", "Biedstrategie tips", "ROI voorspellingen"]
        }
    ];

    // const quickStats = [
    //     { label: "Totale contracten", value: "12.847", change: "+15%", trend: "up" },
    //     { label: "Totale waarde", value: "€2.1B", change: "+12%", trend: "up" },
    //     { label: "Actieve organisaties", value: "1.834", change: "+8%", trend: "up" },
    //     { label: "Gem. contractwaarde", value: "€164K", change: "-3%", trend: "down" }
    // ];

    const timeframes = [
        { value: '1m', label: '1 maand' },
        { value: '3m', label: '3 maanden' },
        { value: '6m', label: '6 maanden' },
        { value: '12m', label: '12 maanden' },
        { value: '24m', label: '2 jaar' }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-800 pt-25">

            {/* Hero Section with Interactive Elements */}
            <section className="pt-12 px-4">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-12">
                        <h1 className="mt-2 inline-block bg-gradient-to-br from-astral-700 to-astral-500 bg-clip-text py-2 text-4xl font-bold tracking-tighter text-transparent sm:text-6xl md:text-6xl dark:from-astral-400 dark:to-astral-300 mb-8">
            Gunning analyse
          </h1>
                        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto mb-8">
                            Krijg diepgaand inzicht in toegekende aanbestedingen. <br></br> Ontdek trends, analyseer concurrenten
                            en verbeter je strategie met data-gedreven inzichten.
                        </p>
                        
                        
                        {/* Quick Action Buttons
                        <div className="flex flex-wrap justify-center gap-4 mb-8">
                            <Button variant="primary" className="group">
                                <Play className="w-4 h-4 mr-2" />
                                Live demo bekijken
                                <ArrowUpRight className="w-4 h-4 ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                            </Button>
                            <Button variant="secondary">
                                <Download className="w-4 h-4 mr-2" />
                                Voorbeeldrapport downloaden
                            </Button>
                        </div> */}
                    </div>
{/* 
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
                        {quickStats.map((stat, index) => (
                            <div key={index} className="bg-white/70 dark:bg-slate-900/70 backdrop-blur-sm rounded-xl p-4 border border-gray-200 dark:border-gray-800 hover:shadow-lg transition-all duration-300">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</span>
                                    <div className={`flex items-center text-sm ${
                                        stat.trend === 'up' ? 'text-green-600' : 
                                        stat.trend === 'down' ? 'text-red-600' : 'text-gray-600'
                                    }`}>
                                        {stat.trend === 'up' ? <ArrowUpRight className="w-4 h-4" /> : 
                                         stat.trend === 'down' ? <ArrowDownRight className="w-4 h-4" /> : null}
                                        {stat.change}
                                    </div>
                                </div>
                                <div className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</div>
                            </div>
                        ))}
                    </div> */}
                </div>
            </section>

            {/* Interactive Dashboard Demo */}
            <section className="py-12 px-4">
                <div className="max-w-6xl mx-auto">
                    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-800 overflow-hidden">
                        {/* Dashboard Header with Controls */}
                        <div className="p-6 border-b border-gray-200 dark:border-gray-800 bg-gradient-to-r from-astral-50 to-blue-50 dark:from-astral-900/20 dark:to-blue-900/20">
                            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Gunningen</h3>
                                <div className="flex items-center space-x-3">
                                    <select 
                                        value={selectedTimeframe} 
                                        onChange={(e) => setSelectedTimeframe(e.target.value)}
                                        className="text-sm border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-astral-500"
                                    >
                                        {timeframes.map(tf => (
                                            <option key={tf.value} value={tf.value}>{tf.label}</option>
                                        ))}
                                    </select>
                                    <button 
                                        onClick={() => setShowFilters(!showFilters)}
                                        className="flex items-center text-sm px-3 py-2 bg-astral-100 dark:bg-astral-900/30 text-astral-700 dark:text-astral-300 rounded-lg hover:bg-astral-200 dark:hover:bg-astral-800 transition-colors"
                                    >
                                        <Filter className="w-4 h-4 mr-2" />
                                        Filters
                                        {showFilters ? <ChevronUp className="w-4 h-4 ml-2" /> : <ChevronDown className="w-4 h-4 ml-2" />}
                                    </button>
                                    {/* <button 
                                        onClick={() => setIsPlaying(!isPlaying)}
                                        className="flex items-center text-sm px-3 py-2 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded-lg hover:bg-green-200 dark:hover:bg-green-800 transition-colors"
                                    >
                                        {isPlaying ? <Pause className="w-4 h-4 mr-2" /> : <Play className="w-4 h-4 mr-2" />}
                                        {isPlaying ? 'Pause' : 'Live'}
                                    </button> */}
                                </div>
                            </div>

                            {/* Expandable Filters */}
                            {showFilters && (
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-gray-50 dark:bg-slate-800 rounded-lg">
                                    <div>
                                        <label className="block text-sm font-medium mb-2">Sector</label>
                                        <select 
                                            value={selectedSector} 
                                            onChange={(e) => setSelectedSector(e.target.value)}
                                            className="w-full text-sm border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 bg-white dark:bg-slate-700"
                                        >
                                            <option value="all">Alle sectoren</option>
                                            <option value="bouw">Bouw</option>
                                            <option value="it">IT & Technologie</option>
                                            <option value="energie">Energie</option>
                                            <option value="diensten">Diensten</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-2">Regio</label>
                                        <select className="w-full text-sm border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 bg-white dark:bg-slate-700">
                                            <option>Alle regio`&apos;s</option>
                                            <option>Vlaanderen</option>
                                            <option>Wallonië</option>
                                            <option>Brussel</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-2">Contractwaarde</label>
                                        <select className="w-full text-sm border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 bg-white dark:bg-slate-700">
                                            <option>Alle waardes</option>
                                            <option>€0 - €100K</option>
                                            <option>€100K - €1M</option>
                                            <option>€1M+</option>
                                        </select>
                                    </div>
                                </div>
                            )}

                            {/* Tab Navigation */}
                            <div className="flex space-x-1 bg-gray-100 dark:bg-slate-800 rounded-lg p-1 mt-4">
                                {[
                                    { id: 'overview', label: 'Overzicht', icon: BarChart3 },
                                    { id: 'sectors', label: 'Sectoren', icon: PieChart },
                                    { id: 'trends', label: 'Trends', icon: LineChart },
                                    { id: 'regions', label: 'Regio\'s', icon: MapPin }
                                ].map(tab => (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id)}
                                        className={`flex items-center px-4 py-2 rounded-md text-sm font-medium transition-all ${
                                            activeTab === tab.id 
                                                ? 'bg-white dark:bg-slate-700 text-astral-600 dark:text-astral-400 shadow-sm' 
                                                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                                        }`}
                                    >
                                        <tab.icon className="w-4 h-4 mr-2" />
                                        {tab.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Dashboard Content */}
                        <div className="p-6">
                            {activeTab === 'overview' && (
                                <div className="space-y-6">
                                    {/* Recent Contracts Table */}
                                    <div>
                                        <div className="overflow-x-auto">
                                            <table className="w-full">
                                                <thead className="bg-gray-50 dark:bg-slate-800">
                                                    <tr>
                                                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Winnaar</th>
                                                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Project</th>
                                                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Organisatie</th>
                                                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Sector</th>
                                                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Waarde</th>
                                                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Trend</th>
                                                    </tr>
                                                </thead>
                                                <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
                                                    {mockAnalyticsData.map((row, index) => (
                                                        <tr key={index} className="hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors">
                                                            <td className="px-4 py-4">
                                                                <div className="font-medium text-gray-900 dark:text-white">{row.winnaar}</div>
                                                                <div className="text-sm text-gray-500 dark:text-gray-400">{row.regio}</div>
                                                            </td>
                                                            <td className="px-4 py-4">
                                                                <div className="text-sm text-gray-900 dark:text-white max-w-xs truncate">{row.project}</div>
                                                            </td>
                                                            <td className="px-4 py-4 text-sm text-gray-600 dark:text-gray-400">{row.organisatie}</td>
                                                            <td className="px-4 py-4">
                                                                <span className="px-2 py-1 text-xs font-medium bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-full">
                                                                    {row.sector}
                                                                </span>
                                                            </td>
                                                            <td className="px-4 py-4 font-medium text-gray-900 dark:text-white">{row.waarde}</td>
                                                            <td className="px-4 py-4">
                                                                <div className={`flex items-center text-sm ${
                                                                    row.trend === 'up' ? 'text-green-600' : 
                                                                    row.trend === 'down' ? 'text-red-600' : 'text-gray-600'
                                                                }`}>
                                                                    {row.trend === 'up' ? <ArrowUpRight className="w-4 h-4 mr-1" /> : 
                                                                     row.trend === 'down' ? <ArrowDownRight className="w-4 h-4 mr-1" /> : 
                                                                     <Activity className="w-4 h-4 mr-1" />}
                                                                    {row.change}
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {activeTab === 'sectors' && (
                                <div className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                        {sectorData.map((sector, index) => (
                                            <div key={index} className="bg-gray-50 dark:bg-slate-800 rounded-lg p-4 hover:shadow-md transition-all duration-300 cursor-pointer">
                                                <div className="flex items-center justify-between mb-3">
                                                    <div className={`w-4 h-4 rounded-full ${sector.color}`}></div>
                                                    <span className={`text-sm font-medium ${
                                                        sector.growth.startsWith('+') ? 'text-green-600' : 'text-red-600'
                                                    }`}>
                                                        {sector.growth}
                                                    </span>
                                                </div>
                                                <h5 className="font-semibold text-gray-900 dark:text-white mb-2">{sector.sector}</h5>
                                                <div className="space-y-1">
                                                    <div className="text-sm text-gray-600 dark:text-gray-400">{sector.count} contracten</div>
                                                    <div className="text-lg font-bold text-gray-900 dark:text-white">{sector.value}</div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {activeTab === 'trends' && (
                                <div className="space-y-6">
                                    <div className="bg-gray-50 dark:bg-slate-800 rounded-lg p-6 text-center">
                                        <LineChart className="w-16 h-16 mx-auto mb-4 text-astral-500" />
                                        <p className="text-gray-600 dark:text-gray-400">Interactieve trendgrafiek wordt hier weergegeven</p>
                                        <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">Beschikbaar in de volledige applicatie</p>
                                    </div>
                                </div>
                            )}

                            {activeTab === 'regions' && (
                                <div className="space-y-6">
                                    <div className="bg-gray-50 dark:bg-slate-800 rounded-lg p-6 text-center">
                                        <Globe className="w-16 h-16 mx-auto mb-4 text-astral-500" />
                                        <p className="text-gray-600 dark:text-gray-400">Interactieve kaart van België wordt hier weergegeven</p>
                                        <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">Beschikbaar in de volledige applicatie</p>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Dashboard Footer */}
                        <div className="p-4 bg-gray-50 dark:bg-slate-800 border-t border-gray-200 dark:border-gray-700 text-center">
                            <Button variant="primary" className="group">
                                <Eye className="w-4 h-4 mr-2" />
                                Bekijk volledige analytics
                                <ArrowUpRight className="w-4 h-4 ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Detailed Insights Section */}
            <section className="py-16 px-4 bg-white dark:bg-slate-900">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">
                            Krachtige inzichten voor betere strategieën
                        </h2>
                        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                            Ontdek trends en patronen die je helpen om competitiever te worden in de aanbestedingsmarkt.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {insights.map((insight) => (
                            <div key={insight.id} className="group">
                                <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-all duration-300 h-full">
                                    <div className="flex items-center mb-4">
                                        <div className="p-3 bg-astral-100 dark:bg-astral-900/30 rounded-lg text-astral-600 dark:text-astral-400 mr-4">
                                            {insight.icon}
                                        </div>
                                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">{insight.title}</h3>
                                    </div>
                                    <p className="text-gray-600 dark:text-gray-400 mb-4">{insight.description}</p>
                                    
                                    <div className={`overflow-hidden transition-all duration-300 ${
                                        expandedInsight === insight.id ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                                    }`}>
                                        <div className="space-y-4">
                                            <p className="text-sm text-gray-600 dark:text-gray-400">{insight.details}</p>
                                            <div className="space-y-2">
                                                {insight.features.map((feature, index) => (
                                                    <div key={index} className="flex items-center text-sm">
                                                        <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                                                        <span className="text-gray-600 dark:text-gray-400">{feature}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>

                                    <button
                                        onClick={() => setExpandedInsight(expandedInsight === insight.id ? null : insight.id)}
                                        className="flex items-center text-astral-600 dark:text-astral-400 hover:text-astral-700 dark:hover:text-astral-300 text-sm font-medium mt-4 group-hover:translate-x-1 transition-all"
                                    >
                                        {expandedInsight === insight.id ? 'Minder details' : 'Meer details'                                        }
                                        {expandedInsight === insight.id ? 
                                            <ChevronUp className="w-4 h-4 ml-1" /> : 
                                            <ChevronDown className="w-4 h-4 ml-1" />
                                        }
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Interactive Features Showcase */}
            {/* <section className="py-16 px-4 bg-gradient-to-br from-astral-50 to-blue-50 dark:from-astral-950/50 dark:to-blue-950/50">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">
                            Geavanceerde analyse functies
                        </h2>
                        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                            Ontdek alle mogelijkheden van onze analytics platform en hoe het jouw bedrijf kan helpen groeien.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <div className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-gray-200 dark:border-gray-800 hover:shadow-lg transition-all duration-300">
                            <div className="flex items-center mb-4">
                                <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg">
                                    <Activity className="w-6 h-6 text-green-600 dark:text-green-400" />
                                </div>
                                <h3 className="text-lg font-semibold ml-3 text-gray-900 dark:text-white">Real-time Monitoring</h3>
                            </div>
                            <p className="text-gray-600 dark:text-gray-400 mb-4">
                                Krijg directe updates wanneer nieuwe contracten worden toegekend in jouw sector.
                            </p>
                            <div className="space-y-2">
                                <div className="flex items-center text-sm">
                                    <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
                                    <span className="text-gray-600 dark:text-gray-400">Live data updates</span>
                                </div>
                                <div className="flex items-center text-sm">
                                    <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                                    <span className="text-gray-600 dark:text-gray-400">Instant notifications</span>
                                </div>
                                <div className="flex items-center text-sm">
                                    <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                                    <span className="text-gray-600 dark:text-gray-400">Custom alerts</span>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-gray-200 dark:border-gray-800 hover:shadow-lg transition-all duration-300">
                            <div className="flex items-center mb-4">
                                <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                                    <Filter className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                                </div>
                                <h3 className="text-lg font-semibold ml-3 text-gray-900 dark:text-white">Geavanceerd Filteren</h3>
                            </div>
                            <p className="text-gray-600 dark:text-gray-400 mb-4">
                                Filter op meer dan 20 verschillende criteria om precies te vinden wat je zoekt.
                            </p>
                            <div className="space-y-2">
                                <div className="flex items-center text-sm">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    <span className="text-gray-600 dark:text-gray-400">Sector & CPV codes</span>
                                </div>
                                <div className="flex items-center text-sm">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    <span className="text-gray-600 dark:text-gray-400">Geografische regio</span>
                                </div>
                                <div className="flex items-center text-sm">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    <span className="text-gray-600 dark:text-gray-400">Contractwaarde bereik</span>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-gray-200 dark:border-gray-800 hover:shadow-lg transition-all duration-300">
                            <div className="flex items-center mb-4">
                                <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                                    <Download className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                                </div>
                                <h3 className="text-lg font-semibold ml-3 text-gray-900 dark:text-white">Export & Rapportage</h3>
                            </div>
                            <p className="text-gray-600 dark:text-gray-400 mb-4">
                                Exporteer data naar Excel, PDF of presenteer via interactieve dashboards.
                            </p>
                            <div className="space-y-2">
                                <div className="flex items-center text-sm">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    <span className="text-gray-600 dark:text-gray-400">Excel & CSV export</span>
                                </div>
                                <div className="flex items-center text-sm">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    <span className="text-gray-600 dark:text-gray-400">PDF rapporten</span>
                                </div>
                                <div className="flex items-center text-sm">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    <span className="text-gray-600 dark:text-gray-400">Custom dashboards</span>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-gray-200 dark:border-gray-800 hover:shadow-lg transition-all duration-300">
                            <div className="flex items-center mb-4">
                                <div className="p-2 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg">
                                    <Zap className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
                                </div>
                                <h3 className="text-lg font-semibold ml-3 text-gray-900 dark:text-white">AI-Gedreven Inzichten</h3>
                            </div>
                            <p className="text-gray-600 dark:text-gray-400 mb-4">
                                Onze AI analyseert patronen en geeft je slimme aanbevelingen voor betere resultaten.
                            </p>
                            <div className="space-y-2">
                                <div className="flex items-center text-sm">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    <span className="text-gray-600 dark:text-gray-400">Voorspellende analyse</span>
                                </div>
                                <div className="flex items-center text-sm">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    <span className="text-gray-600 dark:text-gray-400">Anomalie detectie</span>
                                </div>
                                <div className="flex items-center text-sm">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    <span className="text-gray-600 dark:text-gray-400">Slimme aanbevelingen</span>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-gray-200 dark:border-gray-800 hover:shadow-lg transition-all duration-300">
                            <div className="flex items-center mb-4">
                                <div className="p-2 bg-red-100 dark:bg-red-900/30 rounded-lg">
                                    <Users className="w-6 h-6 text-red-600 dark:text-red-400" />
                                </div>
                                <h3 className="text-lg font-semibold ml-3 text-gray-900 dark:text-white">Team Samenwerking</h3>
                            </div>
                            <p className="text-gray-600 dark:text-gray-400 mb-4">
                                Deel inzichten, maak notities en werk samen met je team aan betere strategieën.
                            </p>
                            <div className="space-y-2">
                                <div className="flex items-center text-sm">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    <span className="text-gray-600 dark:text-gray-400">Gedeelde dashboards</span>
                                </div>
                                <div className="flex items-center text-sm">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    <span className="text-gray-600 dark:text-gray-400">Team annotaties</span>
                                </div>
                                <div className="flex items-center text-sm">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    <span className="text-gray-600 dark:text-gray-400">Rol-gebaseerde toegang</span>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-gray-200 dark:border-gray-800 hover:shadow-lg transition-all duration-300">
                            <div className="flex items-center mb-4">
                                <div className="p-2 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg">
                                    <Globe className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
                                </div>
                                <h3 className="text-lg font-semibold ml-3 text-gray-900 dark:text-white">Mobiele Toegang</h3>
                            </div>
                            <p className="text-gray-600 dark:text-gray-400 mb-4">
                                Toegang tot al je analytics, overal en altijd via onze responsive web app.
                            </p>
                            <div className="space-y-2">
                                <div className="flex items-center text-sm">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    <span className="text-gray-600 dark:text-gray-400">Responsive design</span>
                                </div>
                                <div className="flex items-center text-sm">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    <span className="text-gray-600 dark:text-gray-400">Offline synchronisatie</span>
                                </div>
                                <div className="flex items-center text-sm">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    <span className="text-gray-600 dark:text-gray-400">Push notificaties</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section> */}

            {/* How It Works Section */}
            {/* <section className="py-16 px-4 bg-white dark:bg-slate-900">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">
                            Hoe werkt gunning analyse?
                        </h2>
                        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                            In drie eenvoudige stappen krijg je toegang tot de meest uitgebreide analyse van Belgische aanbestedingen.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                step: "1",
                                title: "Data Verzameling",
                                description: "We verzamelen real-time alle publieke aanbestedingen van meer dan 3.000 Belgische organisaties",
                                icon: <Search className="w-8 h-8" />,
                                details: ["Automatische data synchronisatie", "50.000+ contracten per jaar", "Real-time updates", "Volledige transparantie"]
                            },
                            {
                                step: "2", 
                                title: "AI Analyse",
                                description: "Onze AI analyseert trends, patronen en kansen specifiek voor jouw sector en regio",
                                icon: <TrendingUp className="w-8 h-8" />,
                                details: ["Machine learning algoritmes", "Sector-specifieke insights", "Voorspellende analyse", "Anomalie detectie"]
                            },
                            {
                                step: "3",
                                title: "Actionable Insights",
                                description: "Krijg concrete aanbevelingen en strategieën om je kansen op het winnen van contracten te vergroten",
                                icon: <Target className="w-8 h-8" />,
                                details: ["Gepersonaliseerde rapporten", "Strategische aanbevelingen", "Concurrentie-analyse", "ROI optimalisatie"]
                            }
                        ].map((step, index) => (
                            <div key={index} className="relative">
                                {index < 2 && (
                                    <div className="hidden md:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-astral-200 to-astral-300 dark:from-astral-800 dark:to-astral-700 z-0"></div>
                                )}
                                
                                <div className="relative z-10 bg-gray-50 dark:bg-slate-800 rounded-xl p-6 hover:shadow-lg transition-all duration-300 h-full">
                                    <div className="flex items-center mb-4">
                                        <div className="flex items-center justify-center w-12 h-12 bg-astral-100 dark:bg-astral-900/30 text-astral-600 dark:text-astral-400 rounded-full mr-4 font-bold text-lg">
                                            {step.step}
                                        </div>
                                        <div className="p-2 bg-white dark:bg-slate-700 rounded-lg shadow-sm">
                                            {step.icon}
                                        </div>
                                    </div>
                                    <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white">{step.title}</h3>
                                    <p className="text-gray-600 dark:text-gray-400 mb-4">{step.description}</p>
                                    <div className="space-y-2">
                                        {step.details.map((detail, idx) => (
                                            <div key={idx} className="flex items-center text-sm">
                                                <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                                                <span className="text-gray-600 dark:text-gray-400">{detail}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section> */}

            {/* Testimonials/Case Studies
            <section className="py-16 px-4 bg-gradient-to-br from-gray-50 via-white to-astral-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-800">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">
                            Succesverhalen van onze klanten
                        </h2>
                        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                            Ontdek hoe bedrijven zoals het jouwe meer contracten winnen met onze analytics.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            {
                                company: "TechBuilder NV",
                                sector: "IT & Bouw",
                                result: "+150% meer gewonnen contracten",
                                quote: "Dankzij ProcLogic's analyse zagen we onmiddellijk welke sectoren groeiden. We hebben onze focus verlegd naar duurzame bouwprojecten en onze winst verdrievoudigd.",
                                avatar: "TB",
                                name: "Sarah Vermeulen",
                                position: "Business Development Manager"
                            },
                            {
                                company: "GreenSolutions",
                                sector: "Energie & Milieu",
                                result: "€2.3M extra omzet in 8 maanden",
                                quote: "De concurrentie-analyse was een gamechanger. We zagen precies welke prijsstrategieën werkten en konden onze biedingen optimaliseren.",
                                avatar: "GS",
                                name: "Marc Janssens", 
                                position: "CEO"
                            },
                            {
                                company: "ConsultPlus",
                                sector: "Advies & Diensten",
                                result: "+85% hogere success rate",
                                quote: "Met de regionale insights van ProcLogic richtten we ons op de juiste provincies. Onze hit-rate ging van 15% naar 28% in minder dan een jaar.",
                                avatar: "CP",
                                name: "Lisa Peeters",
                                position: "Strategy Director"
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
                                    <div className="text-2xl font-bold text-green-600 dark:text-green-400 mb-2">
                                        {testimonial.result}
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
                        Klaar om je volgende contract te winnen?
                    </h2>
                    <p className="text-xl mb-8 text-astral-100">
                        Begin vandaag nog met analyseren en ontdek de kansen die je concurrent nog niet heeft gezien.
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
                        Geen kredietkaart vereist • 14 dagen gratis proberen • Annuleer wanneer je wilt
                    </div> */}
                </div>
            </section>

            {/* FAQ Section */}
            <section className="py-16 px-4 bg-white dark:bg-slate-900">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">
                            Veelgestelde vragen over analytics
                        </h2>
                        <p className="text-lg text-gray-600 dark:text-gray-400">
                            Alles wat je wilt weten over onze gunning analyse functionaliteit.
                        </p>
                    </div>

                    <div className="space-y-6">
                        {[
                            {
                                question: "Hoe actueel is de data in de analytics?",
                                answer: "Onze data wordt dagelijks bijgewerkt. Nieuwe contracten verschijnen binnen het uur in je analytics dashboard, zodat je altijd werkt met de meest recente informatie."
                            },
                            {
                                question: "Welke sectoren worden gedekt door de analytics?",
                                answer: "We dekken alle sectoren waarin publieke aanbestedingen plaatsvinden: bouw, IT, energie, transport, diensten, consultancy, en meer. Onze database bevat contracten alle Belgische overheidsorganisaties."
                            },
                                                        {
                                question: "Welke sectoren worden gedekt door de analytics?",
                                answer: "We dekken alle sectoren waarin publieke aanbestedingen plaatsvinden: bouw, IT, energie, transport, diensten, consultancy, en meer. Onze database bevat contracten alle Belgische overheidsorganisaties."
                            },
                            {
    question: "Kan ik analytics combineren met mijn interne bedrijfsdata?",
    answer: "Via onze API kan je interne data en project data combineren met onze marktanalytics. Dit geeft je een compleet beeld van je performance versus marktpotentieel."
}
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
                </div>
            </section>

                                    <section className="py-8 px-4 bg-gradient-to-r from-gray-100 to-astral-100 dark:from-slate-800 dark:to-slate-700">
                <div className="max-w-6xl mx-auto">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                        <div>
                            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                                Analyseer en win publieke aanbestedingen vandaag nog
                            </h3>
                            <p className="text-gray-600 dark:text-gray-400">
                                Analyseer je competitie en maak de beste keuzes om te winnen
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
                                <div className="text-sm text-gray-600 dark:text-gray-400">Team plan vanaf:</div>
                                <div className="text-xl font-bold text-gray-900 dark:text-white">€170<span className="text-sm font-normal">/maand</span></div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}