"use client";

import { Button } from '@/components/Button';
import { RiArrowRightLine, RiSearchLine, RiUserLine, RiBankLine, RiMapPinLine, RiDownloadLine, RiRefreshLine, RiFilterLine } from '@remixicon/react';
import { 
    Target, CheckCircle, Zap, TrendingUp, Users, Brain, Clock, Award, 
    FileText, MapPin, Building, Briefcase, Calendar, Bell, Eye, 
    ChevronDown, ChevronUp, Play, Pause, Settings, Star, Heart,
    Filter, Download, RefreshCw, Search, ArrowRight, Globe,
    Lightbulb, Shield, Database, Cpu, BarChart3, Activity
} from 'lucide-react';
import Link from 'next/link';
import { Logo } from '../../../public/Logo';
import { useState } from 'react';

export default function RecommendationsPage() {
    const [activeFilter, setActiveFilter] = useState('all');
    const [selectedMatch, setSelectedMatch] = useState('80');
    const [isAutoRefresh, setIsAutoRefresh] = useState(true);
    const [expandedCard, setExpandedCard] = useState<string | null>(null);
    const [profileCompletion, setProfileCompletion] = useState(75);
    const [showFilters, setShowFilters] = useState(false);

    // Mock recommendations data with Belgian context
    const mockRecommendations = [
        {
            id: 'rec-1',
            title: 'Renovatie schoolgebouw Sint-Pieters',
            organisation: 'Stad Gent',
            sector: 'Bouw & Renovatie',
            value: '€850.000',
            deadline: '15 maart 2025',
            match: 94,
            reason: 'Perfect match: Bouwervaring + Onderwijssector + Gent regio',
            tags: ['Onderwijs', 'Renovatie', 'Oost-Vlaanderen'],
            urgency: 'high',
            newBadge: true,
            description: 'Volledige renovatie van 3 verdiepingen inclusief energetische maatregelen'
        },
        {
            id: 'rec-2', 
            title: 'IT-infrastructuur modernisering',
            organisation: 'VDAB',
            sector: 'IT & Technologie',
            value: '€1.200.000',
            deadline: '28 februari 2025',
            match: 89,
            reason: 'Sterke match: IT-expertise + Overheid + Vlaanderen',
            tags: ['Cloud', 'Modernisering', 'Vlaanderen'],
            urgency: 'medium',
            newBadge: false,
            description: 'Migratie naar cloud-gebaseerde systemen met uitgebreide training'
        },
        {
            id: 'rec-3',
            title: 'Duurzame energieoplossingen campus',
            organisation: 'KU Leuven',
            sector: 'Energie & Milieu',
            value: '€2.100.000',
            deadline: '10 april 2025',
            match: 87,
            reason: 'Goede match: Duurzaamheid + Universiteit + Brabant',
            tags: ['Zonnepanelen', 'Universitair', 'Vlaams-Brabant'],
            urgency: 'low',
            newBadge: true,
            description: 'Installatie van zonnepanelen en warmtepompen op universiteitscampus'
        },
        {
            id: 'rec-4',
            title: 'Digitalisering dienstverlening',
            organisation: 'Stad Antwerpen',
            sector: 'Consultancy',
            value: '€650.000',
            deadline: '22 maart 2025',
            match: 82,
            reason: 'Match: Digitalisering + Lokaal bestuur + Antwerpen',
            tags: ['Digitaal', 'Gemeente', 'Antwerpen'],
            urgency: 'medium',
            newBadge: false,
            description: 'Herontwerp van digitale dienstverlening voor burgers'
        }
    ];

    const profileCriteria = [
        { label: 'Sector expertise', completed: true, description: 'Bouw, IT, Energie' },
        { label: 'Geografische voorkeur', completed: true, description: 'Vlaanderen, Brussel' },
        { label: 'Bedrijfsgrootte', completed: true, description: '50-200 werknemers' },
        { label: 'Financiële capaciteit', completed: false, description: 'Nog in te stellen' },
        { label: 'Certificeringen', completed: false, description: 'ISO certficaten toevoegen' },
        { label: 'Referentieprojecten', completed: true, description: '12 projecten toegevoegd' }
    ];

    const quickStats = [
        { label: 'Nieuwe deze week', value: '23', change: '+8', trend: 'up', icon: <Zap className="w-5 h-5" /> },
        { label: 'Gemiddelde match', value: '87%', change: '+3%', trend: 'up', icon: <Target className="w-5 h-5" /> },
        { label: 'Gevolgde projecten', value: '14', change: '+2', trend: 'up', icon: <Heart className="w-5 h-5" /> },
        { label: 'Deadline deze maand', value: '7', change: '0', trend: 'stable', icon: <Calendar className="w-5 h-5" /> }
    ];

    const benefits = [
        {
            icon: <Brain className="w-6 h-6" />,
            title: "AI-Matching Algoritme",
            description: "95% nauwkeurigheid in het vinden van relevante aanbestedingen",
            details: "Onze geavanceerde AI analyseert niet alleen je bedrijfsprofiel, maar leert ook van je gedrag en voorkeuren. Hierdoor worden de aanbevelingen steeds beter.",
            features: ["Machine learning", "Gedragsanalyse", "Continue verbetering", "Sectorsspecialisatie"]
        },
        {
            icon: <Clock className="w-6 h-6" />,
            title: "Real-time Updates", 
            description: "Onmiddellijke notificaties bij nieuwe geschikte projecten",
            details: "Mis nooit meer een kans. Onze systemen scannen 24/7 alle Belgische aanbestedingsplatformen en sturen je direct een melding wanneer er iets interessants verschijnt.",
            features: ["24/7 monitoring", "Instant notificaties", "Email & SMS alerts", "Dashboard updates"]
        },
        {
            icon: <Target className="w-6 h-6" />,
            title: "Gepersonaliseerde Profielen",
            description: "Aanbevelingen die perfect aansluiten bij je expertise",
            details: "Creëer gedetailleerde bedrijfsprofielen met je specialisaties, geografische voorkeur, team grootte en financiële capaciteit voor ultra-gerichte aanbevelingen.",
            features: ["Sector filters", "Geo-targeting", "Capaciteitsmatching", "Ervaring analyse"]
        },
        {
            icon: <TrendingUp className="w-6 h-6" />,
            title: "Slimme Prioritering",
            description: "Automatische ranking op kans van succes",
            details: "Onze AI berekent niet alleen of een project bij je past, maar ook je kansen om te winnen gebaseerd op historische data en concurrentieanalyse.",
            features: ["Success probability", "Concurrentie-analyse", "Historische trends", "Win-rate voorspelling"]
        }
    ];

    const filterOptions = [
        { value: 'all', label: 'Alle aanbevelingen', count: 47 },
        { value: 'new', label: 'Nieuw deze week', count: 12 },
        { value: 'high', label: 'Hoge match (>90%)', count: 8 },
        { value: 'urgent', label: 'Deadline < 30 dagen', count: 15 },
        { value: 'followed', label: 'Gevolgd', count: 14 }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-800 pt-25">

            {/* Hero Section */}
            <section className="pt-12 pb-8 px-4">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-12">
                        <h1 className="mt-2 inline-block bg-gradient-to-br from-astral-700 to-astral-500 bg-clip-text py-2 text-4xl font-bold tracking-tighter text-transparent sm:text-6xl md:text-6xl dark:from-astral-400 dark:to-astral-300 mb-8">
            Gepersonaliseerde aanbevelingen
          </h1>
                        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto mb-8">
                            Laat AI de perfect passende overheidsopdrachten voor jou vinden. 
                            Vergroot je klantenbestand met gekwalificeerde leads en mis nooit meer een kans die bij je bedrijf past.
                        </p>
                        
                        {/* Quick Action Buttons */}
                        <div className="flex flex-wrap justify-center gap-4 mb-8">
                            <Button variant="primary" className="group">
                                <Play className="w-4 h-4 mr-2" />
                                Bekijk live demo
                                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                            </Button>
                            <Button variant="secondary">
                                <Download className="w-4 h-4 mr-2" />
                                Download voorbeeldrapport
                            </Button>
                        </div>
                    </div>

                    {/* Quick Stats Dashboard */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
                        {quickStats.map((stat, index) => (
                            <div key={index} className="bg-white/70 dark:bg-slate-900/70 backdrop-blur-sm rounded-xl p-4 border border-gray-200 dark:border-gray-800 hover:shadow-lg transition-all duration-300">
                                <div className="flex items-center justify-between mb-2">
                                    <div className="p-2 bg-astral-100 dark:bg-astral-900/30 rounded-lg text-astral-600 dark:text-astral-400">
                                        {stat.icon}
                                    </div>
                                    <div className={`text-sm font-medium ${
                                        stat.trend === 'up' ? 'text-green-600' : 
                                        stat.trend === 'down' ? 'text-red-600' : 'text-gray-600'
                                    }`}>
                                        {stat.change}
                                    </div>
                                </div>
                                <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">{stat.value}</div>
                                <div className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Profile Completion Section */}
            <section className="py-8 px-4 bg-gradient-to-r from-astral-50 to-blue-50 dark:from-astral-950/50 dark:to-blue-950/50">
                <div className="max-w-6xl mx-auto">
                    <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-gray-200 dark:border-gray-800 shadow-sm">
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Profiel volledigheid</h3>
                                <p className="text-gray-600 dark:text-gray-400">Verbeter je aanbevelingen door je profiel te vervolledigen</p>
                            </div>
                            <div className="text-right">
                                <div className="text-3xl font-bold text-astral-600 dark:text-astral-400">{profileCompletion}%</div>
                                <div className="text-sm text-gray-500">voltooid</div>
                            </div>
                        </div>

                        <div className="mb-6">
                            <div className="bg-gray-200 dark:bg-gray-700 rounded-full h-3 mb-4">
                                <div 
                                    className="bg-gradient-to-r from-astral-500 to-blue-500 h-3 rounded-full transition-all duration-500"
                                    style={{ width: `${profileCompletion}%` }}
                                ></div>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {profileCriteria.map((criterion, index) => (
                                <div key={index} className="flex items-center p-3 bg-gray-50 dark:bg-slate-800 rounded-lg">
                                    <div className={`w-5 h-5 rounded-full mr-3 flex items-center justify-center ${
                                        criterion.completed ? 'bg-green-500' : 'bg-gray-300 dark:bg-gray-600'
                                    }`}>
                                        {criterion.completed && <CheckCircle className="w-3 h-3 text-white" />}
                                    </div>
                                    <div className="flex-1">
                                        <div className="font-medium text-gray-900 dark:text-white text-sm">{criterion.label}</div>
                                        <div className="text-xs text-gray-600 dark:text-gray-400">{criterion.description}</div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-6 text-center">
                            <Button variant="secondary" size="sm">
                                <Settings className="w-4 h-4 mr-2" />
                                Profiel aanpassen
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Interactive Recommendations Dashboard */}
            <section className="py-12 px-4">
                <div className="max-w-6xl mx-auto">
                    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-800 overflow-hidden">
                        {/* Dashboard Header */}
                        <div className="p-6 border-b border-gray-200 dark:border-gray-800 bg-gradient-to-r from-astral-50 to-blue-50 dark:from-astral-900/20 dark:to-blue-900/20">
                            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Live Aanbevelingen Dashboard</h3>
                                <div className="flex items-center space-x-3">
                                    <div className="flex items-center text-sm">
                                        <div className={`w-3 h-3 rounded-full mr-2 ${isAutoRefresh ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`}></div>
                                        <span className="text-gray-600 dark:text-gray-400">
                                            {isAutoRefresh ? 'Live updates aan' : 'Updates gepauzeerd'}
                                        </span>
                                    </div>
                                    <button 
                                        onClick={() => setIsAutoRefresh(!isAutoRefresh)}
                                        className="flex items-center text-sm px-3 py-2 bg-astral-100 dark:bg-astral-900/30 text-astral-700 dark:text-astral-300 rounded-lg hover:bg-astral-200 dark:hover:bg-astral-800 transition-colors"
                                    >
                                        {isAutoRefresh ? <Pause className="w-4 h-4 mr-2" /> : <Play className="w-4 h-4 mr-2" />}
                                        {isAutoRefresh ? 'Pauzeer' : 'Start'}
                                    </button>
                                    <button 
                                        onClick={() => setShowFilters(!showFilters)}
                                        className="flex items-center text-sm px-3 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-800 transition-colors"
                                    >
                                        <Filter className="w-4 h-4 mr-2" />
                                        Filters
                                        {showFilters ? <ChevronUp className="w-4 h-4 ml-2" /> : <ChevronDown className="w-4 h-4 ml-2" />}
                                    </button>
                                </div>
                            </div>

                            {/* Filter Tabs */}
                            <div className="flex flex-wrap gap-2 mb-4">
                                {filterOptions.map(filter => (
                                    <button
                                        key={filter.value}
                                        onClick={() => setActiveFilter(filter.value)}
                                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                                            activeFilter === filter.value 
                                                ? 'bg-astral-600 text-white shadow-md' 
                                                : 'bg-white dark:bg-slate-800 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-slate-700 border border-gray-200 dark:border-gray-700'
                                        }`}
                                    >
                                        {filter.label}
                                        <span className="ml-2 px-2 py-0.5 bg-black/10 rounded-full text-xs">
                                            {filter.count}
                                        </span>
                                    </button>
                                ))}
                            </div>

                            {/* Expandable Advanced Filters */}
                            {showFilters && (
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-gray-50 dark:bg-slate-800 rounded-lg">
                                    <div>
                                        <label className="block text-sm font-medium mb-2">Minimum match %</label>
                                        <select 
                                            value={selectedMatch} 
                                            onChange={(e) => setSelectedMatch(e.target.value)}
                                            className="w-full text-sm border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 bg-white dark:bg-slate-700"
                                        >
                                            <option value="50">50% en hoger</option>
                                            <option value="70">70% en hoger</option>
                                            <option value="80">80% en hoger</option>
                                            <option value="90">90% en hoger</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-2">Sector</label>
                                        <select className="w-full text-sm border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 bg-white dark:bg-slate-700">
                                            <option>Alle sectoren</option>
                                            <option>Bouw & Renovatie</option>
                                            <option>IT & Technologie</option>
                                            <option>Energie & Milieu</option>
                                            <option>Consultancy</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-2">Contractwaarde</label>
                                        <select className="w-full text-sm border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 bg-white dark:bg-slate-700">
                                            <option>Alle waardes</option>
                                            <option>€0 - €500K</option>
                                            <option>€500K - €1M</option>
                                            <option>€1M - €5M</option>
                                            <option>€5M+</option>
                                        </select>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Recommendations List */}
                        <div className="p-6">
                            <div className="space-y-4">
                                {mockRecommendations.map((rec) => (
                                    <div key={rec.id} className="bg-gray-50 dark:bg-slate-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all duration-300 cursor-pointer">
                                        <div className="flex items-start justify-between mb-4">
                                            <div className="flex-1">
                                                <div className="flex items-center gap-3 mb-2">
                                                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white">{rec.title}</h4>
                                                    {rec.newBadge && (
                                                        <span className="px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs font-medium rounded-full">
                                                            Nieuw
                                                        </span>
                                                    )}
                                                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                                                        rec.urgency === 'high' ? 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400' :
                                                        rec.urgency === 'medium' ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400' :
                                                        'bg-gray-100 dark:bg-gray-900/30 text-gray-700 dark:text-gray-400'
                                                    }`}>
                                                        {rec.urgency === 'high' ? 'Urgent' : rec.urgency === 'medium' ? 'Normaal' : 'Ruim de tijd'}
                                                    </span>
                                                </div>
                                                <div className="flex items-center text-sm text-gray-600 dark:text-gray-400 mb-2">
                                                    <Building className="w-4 h-4 mr-2" />
                                                    {rec.organisation}
                                                    <span className="mx-2">•</span>
                                                    {rec.sector}
                                                    <span className="mx-2">•</span>
                                                    <Calendar className="w-4 h-4 mr-1" />
                                                    {rec.deadline}
                                                </div>
                                                <p className="text-sm text-gray-700 dark:text-gray-300 mb-3">{rec.description}</p>
                                                <div className="flex items-center gap-2 mb-3">
                                                    {rec.tags.map((tag, index) => (
                                                        <span key={index} className="px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 text-xs rounded-full">
                                                            {tag}
                                                        </span>
                                                    ))}
                                                </div>
                                                <div className="text-sm text-astral-600 dark:text-astral-400 mb-3">
                                                    <Lightbulb className="w-4 h-4 inline mr-2" />
                                                    {rec.reason}
                                                </div>
                                            </div>
                                            <div className="text-right ml-4">
                                                <div className="text-xl font-bold text-gray-900 dark:text-white mb-2">{rec.value}</div>
                                                <div className="flex items-center justify-end mb-2">
                                                    <div className="text-right mr-3">
                                                        <div className="text-sm text-gray-600 dark:text-gray-400">Match</div>
                                                        <div className="text-2xl font-bold text-astral-600 dark:text-astral-400">{rec.match}%</div>
                                                    </div>
                                                    <div className="w-16 h-16 relative">
                                                        <svg className="w-16 h-16 transform -rotate-90" viewBox="0 0 36 36">
                                                            <path
                                                                d="m18,2.0845 a 15.9155,15.9155 0 0,1 0,31.831 a 15.9155,15.9155 0 0,1 0,-31.831"
                                                                fill="none"
                                                                stroke="currentColor"
                                                                strokeWidth="2"
                                                                className="text-gray-200 dark:text-gray-700"
                                                            />
                                                            <path
                                                                d="m18,2.0845 a 15.9155,15.9155 0 0,1 0,31.831 a 15.9155,15.9155 0 0,1 0,-31.831"
                                                                fill="none"
                                                                stroke="currentColor"
                                                                strokeWidth="2"
                                                                strokeDasharray={`${rec.match}, 100`}
                                                                className="text-astral-500"
                                                            />
                                                        </svg>
                                                    </div>
                                                </div>
                                                <div className="flex gap-2">
                                                    <button className="p-2 bg-white dark:bg-slate-700 rounded-lg shadow-sm hover:shadow-md transition-all">
                                                        <Heart className="w-4 h-4 text-gray-600 dark:text-gray-400 hover:text-red-500" />
                                                    </button>
                                                    <button className="p-2 bg-white dark:bg-slate-700 rounded-lg shadow-sm hover:shadow-md transition-all">
                                                        <Eye className="w-4 h-4 text-gray-600 dark:text-gray-400 hover:text-blue-500" />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Expandable details */}
                                        <div className={`overflow-hidden transition-all duration-300 ${
                                            expandedCard === rec.id ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                                        }`}>
                                            <div className="border-t border-gray-200 dark:border-gray-700 pt-4 mt-4">
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                    <div>
                                                        <h5 className="font-medium text-gray-900 dark:text-white mb-2">Waarom dit past bij je bedrijf:</h5>
                                                        <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                                                            <li className="flex items-center"><CheckCircle className="w-4 h-4 text-green-500 mr-2" />Sector expertise match</li>
                                                            <li className="flex items-center"><CheckCircle className="w-4 h-4 text-green-500 mr-2" />Geografische voorkeur</li>
                                                            <li className="flex items-center"><CheckCircle className="w-4 h-4 text-green-500 mr-2" />Vergelijkbare projecten</li>
                                                        </ul>
                                                    </div>
                                                    <div>
                                                        <h5 className="font-medium text-gray-900 dark:text-white mb-2">Volgende stappen:</h5>
                                                        <div className="space-y-2">
                                                            <Button variant="primary" size="sm" className="w-full">
                                                                <FileText className="w-4 h-4 mr-2" />
                                                                Bekijk volledige aanbesteding
                                                            </Button>
                                                            <Button variant="secondary" size="sm" className="w-full">
                                                                <Users className="w-4 h-4 mr-2" />
                                                                Vergelijkbare projecten
                                                            </Button>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <button
                                            onClick={() => setExpandedCard(expandedCard === rec.id ? null : rec.id)}
                                            className="flex items-center text-astral-600 dark:text-astral-400 hover:text-astral-700 dark:hover:text-astral-300 text-sm font-medium mt-4 group-hover:translate-x-1 transition-all"
                                        >
                                            {expandedCard === rec.id ? 'Minder details' : 'Meer details'}
                                            {expandedCard === rec.id ? 
                                                <ChevronUp className="w-4 h-4 ml-1" /> : 
                                                <ChevronDown className="w-4 h-4 ml-1" />
                                            }
                                        </button>
                                    </div>
                                ))}
                            </div>

                            {/* Load More */}
                            <div className="text-center mt-8">
                                <Button variant="secondary">
                                    <RefreshCw className="w-4 h-4 mr-2" />
                                    Laad meer aanbevelingen
                                </Button>
                            </div>
                        </div>

                        {/* Dashboard Footer */}
                        <div className="p-4 bg-gray-50 dark:bg-slate-800 border-t border-gray-200 dark:border-gray-700 text-center">
                            <Button variant="primary" className="group">
                                <Eye className="w-4 h-4 mr-2" />
                                Bekijk alle 47 aanbevelingen
                                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Benefits Section */}
            <section className="py-16 px-4 bg-white dark:bg-slate-900">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">
                            Waarom onze aanbevelingen zo effectief zijn
                        </h2>
                        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                            Vergroot je klantenbestand met gekwalificeerde leads door onze geavanceerde AI-technologie die perfect aansluit bij jouw bedrijfsprofiel.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {benefits.map((benefit, index) => (
                            <div key={index} className="group">
                                <div className="bg-gray-50 dark:bg-slate-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-all duration-300 h-full">
                                    <div className="flex items-center mb-4">
                                        <div className="p-3 bg-astral-100 dark:bg-astral-900/30 rounded-lg text-astral-600 dark:text-astral-400 mr-4">
                                            {benefit.icon}
                                        </div>
                                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">{benefit.title}</h3>
                                    </div>
                                    <p className="text-gray-600 dark:text-gray-400 mb-4">{benefit.description}</p>
                                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{benefit.details}</p>
                                    
                                    <div className="space-y-2">
                                        {benefit.features.map((feature, idx) => (
                                            <div key={idx} className="flex items-center text-sm">
                                                <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                                                <span className="text-gray-600 dark:text-gray-400">{feature}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Advanced Features Section */}
            <section className="py-16 px-4 bg-gradient-to-br from-astral-50 to-blue-50 dark:from-astral-950/50 dark:to-blue-950/50">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">
                            Geavanceerde prospectie functies
                        </h2>
                        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                            Ontdek alle mogelijkheden om je ideale aanbestedingen te vinden en je bedrijf te laten groeien.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {/* Smart Filtering */}
                        <div className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-gray-200 dark:border-gray-800 hover:shadow-lg transition-all duration-300">
                            <div className="flex items-center mb-4">
                                <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                                    <Filter className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                                </div>
                                <h3 className="text-lg font-semibold ml-3 text-gray-900 dark:text-white">Smart Filtering</h3>
                            </div>
                            <p className="text-gray-600 dark:text-gray-400 mb-4">
                                Filter op meer dan 15 criteria om precies de aanbestedingen te vinden die bij je passen.
                            </p>
                            <div className="space-y-2">
                                <div className="flex items-center text-sm">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    <span className="text-gray-600 dark:text-gray-400">Sector & activiteiten</span>
                                </div>
                                <div className="flex items-center text-sm">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    <span className="text-gray-600 dark:text-gray-400">Geografische locatie</span>
                                </div>
                                <div className="flex items-center text-sm">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    <span className="text-gray-600 dark:text-gray-400">Contractwaarde bereik</span>
                                </div>
                                <div className="flex items-center text-sm">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    <span className="text-gray-600 dark:text-gray-400">Deadline filters</span>
                                </div>
                            </div>
                        </div>

                        {/* AI Predictions */}
                        <div className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-gray-200 dark:border-gray-800 hover:shadow-lg transition-all duration-300">
                            <div className="flex items-center mb-4">
                                <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                                    <Cpu className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                                </div>
                                <h3 className="text-lg font-semibold ml-3 text-gray-900 dark:text-white">AI Voorspellingen</h3>
                            </div>
                            <p className="text-gray-600 dark:text-gray-400 mb-4">
                                Onze AI voorspelt je kansen op succes en geeft strategische aanbevelingen.
                            </p>
                            <div className="space-y-2">
                                <div className="flex items-center text-sm">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    <span className="text-gray-600 dark:text-gray-400">Success probability</span>
                                </div>
                                <div className="flex items-center text-sm">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    <span className="text-gray-600 dark:text-gray-400">Concurrentie-analyse</span>
                                </div>
                                <div className="flex items-center text-sm">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    <span className="text-gray-600 dark:text-gray-400">Prijsstrategie tips</span>
                                </div>
                                <div className="flex items-center text-sm">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    <span className="text-gray-600 dark:text-gray-400">Timing aanbevelingen</span>
                                </div>
                            </div>
                        </div>

                        {/* Real-time Alerts */}
                        <div className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-gray-200 dark:border-gray-800 hover:shadow-lg transition-all duration-300">
                            <div className="flex items-center mb-4">
                                <div className="p-2 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg">
                                    <Bell className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
                                </div>
                                <h3 className="text-lg font-semibold ml-3 text-gray-900 dark:text-white">Real-time Alerts</h3>
                            </div>
                            <p className="text-gray-600 dark:text-gray-400 mb-4">
                                Ontvang direct meldingen van nieuwe kansen die perfect bij je bedrijf passen.
                            </p>
                            <div className="space-y-2">
                                <div className="flex items-center text-sm">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    <span className="text-gray-600 dark:text-gray-400">Instant notifications</span>
                                </div>
                                <div className="flex items-center text-sm">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    <span className="text-gray-600 dark:text-gray-400">Email & SMS alerts</span>
                                </div>
                                <div className="flex items-center text-sm">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    <span className="text-gray-600 dark:text-gray-400">Custom triggers</span>
                                </div>
                                <div className="flex items-center text-sm">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    <span className="text-gray-600 dark:text-gray-400">Deadline reminders</span>
                                </div>
                            </div>
                        </div>

                        {/* Data Export */}
                        <div className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-gray-200 dark:border-gray-800 hover:shadow-lg transition-all duration-300">
                            <div className="flex items-center mb-4">
                                <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg">
                                    <Download className="w-6 h-6 text-green-600 dark:text-green-400" />
                                </div>
                                <h3 className="text-lg font-semibold ml-3 text-gray-900 dark:text-white">Data Export</h3>
                            </div>
                            <p className="text-gray-600 dark:text-gray-400 mb-4">
                                Exporteer je prospectlijsten en integreer met je bestaande CRM-systemen.
                            </p>
                            <div className="space-y-2">
                                <div className="flex items-center text-sm">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    <span className="text-gray-600 dark:text-gray-400">Excel & CSV export</span>
                                </div>
                                <div className="flex items-center text-sm">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    <span className="text-gray-600 dark:text-gray-400">CRM integraties</span>
                                </div>
                                <div className="flex items-center text-sm">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    <span className="text-gray-600 dark:text-gray-400">API toegang</span>
                                </div>
                                <div className="flex items-center text-sm">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    <span className="text-gray-600 dark:text-gray-400">Bulk downloads</span>
                                </div>
                            </div>
                        </div>

                        {/* Team Collaboration */}
                        <div className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-gray-200 dark:border-gray-800 hover:shadow-lg transition-all duration-300">
                            <div className="flex items-center mb-4">
                                <div className="p-2 bg-red-100 dark:bg-red-900/30 rounded-lg">
                                    <Users className="w-6 h-6 text-red-600 dark:text-red-400" />
                                </div>
                                <h3 className="text-lg font-semibold ml-3 text-gray-900 dark:text-white">Team Samenwerking</h3>
                            </div>
                            <p className="text-gray-600 dark:text-gray-400 mb-4">
                                Deel aanbevelingen, voeg notities toe en werk samen aan je prospectie strategie.
                            </p>
                            <div className="space-y-2">
                                <div className="flex items-center text-sm">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    <span className="text-gray-600 dark:text-gray-400">Gedeelde lijsten</span>
                                </div>
                                <div className="flex items-center text-sm">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    <span className="text-gray-600 dark:text-gray-400">Team notities</span>
                                </div>
                                <div className="flex items-center text-sm">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    <span className="text-gray-600 dark:text-gray-400">Rol-gebaseerde toegang</span>
                                </div>
                                <div className="flex items-center text-sm">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    <span className="text-gray-600 dark:text-gray-400">Activity tracking</span>
                                </div>
                            </div>
                        </div>

                        {/* Data Quality */}
                        <div className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-gray-200 dark:border-gray-800 hover:shadow-lg transition-all duration-300">
                            <div className="flex items-center mb-4">
                                <div className="p-2 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg">
                                    <Shield className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
                                </div>
                                <h3 className="text-lg font-semibold ml-3 text-gray-900 dark:text-white">Data Kwaliteit</h3>
                            </div>
                            <p className="text-gray-600 dark:text-gray-400 mb-4">
                                Werk met de meest actuele en betrouwbare aanbestedingsdata van België.
                            </p>
                            <div className="space-y-2">
                                <div className="flex items-center text-sm">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    <span className="text-gray-600 dark:text-gray-400">Dagelijkse updates</span>
                                </div>
                                <div className="flex items-center text-sm">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    <span className="text-gray-600 dark:text-gray-400">Geverifieerde data</span>
                                </div>
                                <div className="flex items-center text-sm">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    <span className="text-gray-600 dark:text-gray-400">100% Belgische bronnen</span>
                                </div>
                                <div className="flex items-center text-sm">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    <span className="text-gray-600 dark:text-gray-400">Deduplicatie</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* How It Works Section */}
            <section className="py-16 px-4 bg-white dark:bg-slate-900">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">
                            Hoe werken gepersonaliseerde aanbevelingen?
                        </h2>
                        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                            In drie eenvoudige stappen krijg je toegang tot perfect passende aanbestedingen voor jouw bedrijf.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                step: "1",
                                title: "Profiel Opstellen",
                                description: "Creëer je gedetailleerde bedrijfsprofiel met expertise, regio's en voorkeuren",
                                icon: <RiUserLine className="w-8 h-8" />,
                                details: ["Sector specialisaties", "Geografische voorkeur", "Team grootte", "Financiële capaciteit", "Certificeringen", "Referentieprojecten"]
                            },
                            {
                                step: "2", 
                                title: "AI Matching",
                                description: "Onze AI analyseert alle beschikbare aanbestedingen en berekent match-percentages",
                                icon: <Brain className="w-8 h-8" />,
                                details: ["Real-time scanning", "Smart algoritmes", "Contextuelle analyse", "Concurrentie-evaluatie", "Success probability", "Trend detectie"]
                            },
                            {
                                step: "3",
                                title: "Gepersonaliseerde Lijst",
                                description: "Ontvang dagelijks een lijst met de best passende aanbestedingen",
                                icon: <Target className="w-8 h-8" />,
                                details: ["Prioriteit ranking", "Match explanatie", "Success tips", "Deadline tracking", "Team sharing", "Export opties"]
                            }
                        ].map((step, index) => (
                            <div key={index} className="relative">
                                {/* Connection Line */}
                                {index < 2 && (
                                    <div className="hidden md:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-astral-200 to-astral-300 dark:from-astral-800 dark:to-astral-700 z-0"></div>
                                )}
                                
                                <div className="relative z-10 bg-gray-50 dark:bg-slate-800 rounded-xl p-6 hover:shadow-lg transition-all duration-300 h-full">
                                    <div className="flex items-center mb-4">
                                        <div className="flex items-center justify-center w-12 h-12 bg-astral-100 dark:bg-astral-900/30 text-astral-600 dark:text-astral-400 rounded-full mr-4 font-bold text-lg">
                                            {step.step}
                                        </div>
                                        <div className="p-2 bg-white dark:bg-slate-700 rounded-lg shadow-sm text-astral-600 dark:text-astral-400">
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
            </section>

            {/* Success Stories */}
            <section className="py-16 px-4 bg-gradient-to-br from-gray-50 via-white to-astral-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-800">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">
                            Succesverhalen van bedrijven zoals het jouwe
                        </h2>
                        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                            Ontdek hoe onze aanbevelingen bedrijven helpen groeien en meer contracten winnen.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            {
                                company: "BuildTech Solutions",
                                sector: "Bouw & Renovatie",
                                result: "+200% meer leads per maand",
                                quote: "Dankzij ProcLogic's aanbevelingen vinden we perfect passende projecten. We hoeven niet meer uren te spenderen aan zoeken - alles komt automatisch naar ons toe.",
                                avatar: "BT",
                                name: "Peter Van Den Berg",
                                position: "Business Development Director",
                                metrics: ["85% match accuracy", "30 leads/maand", "60% tijdsbesparing"]
                            },
                            {
                                company: "InnovatIT",
                                sector: "IT & Digitalisering",
                                result: "€1.8M extra omzet in 6 maanden",
                                quote: "De AI weet precies welke IT-projecten bij onze expertise passen. We hebben meer hoogwaardige leads dan ooit en kunnen selectiever zijn in onze keuzes.",
                                avatar: "IT",
                                name: "Sarah Claes", 
                                position: "CEO",
                                metrics: ["92% relevantie", "45 nieuwe leads", "3x meer conversie"]
                            },
                            {
                                company: "EcoEnergy Partners",
                                sector: "Duurzame Energie",
                                result: "+150% toename in projecten",
                                quote: "ProcLogic heeft ons geholpen om de juiste energieprojecten te vinden in heel Vlaanderen. De geografische filtering werkt perfect voor ons businessmodel.",
                                avatar: "EE",
                                name: "Marc Janssens",
                                position: "Commercieel Manager",
                                metrics: ["78% lokale matches", "25 projecten", "40% groei"]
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
            </section>

            {/* CTA Section */}
            <section className="py-16 px-4 bg-gradient-to-br from-astral-600 to-blue-700 text-white">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-3xl md:text-4xl font-bold mb-6">
                        Klaar om je perfecte aanbestedingen te vinden?
                    </h2>
                    <p className="text-xl mb-8 text-astral-100">
                        Begin vandaag nog met gepersonaliseerde aanbevelingen en vergroot je klantenbestand met gekwalificeerde leads.
                    </p>
                    
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button href="/contact" variant="secondary" size="lg" className="group bg-white text-astral-600 hover:bg-gray-100">
                            <Play className="w-5 h-5 mr-2" />
                            Start gratis demo
                            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                        </Button>
                        <Button href="/pricing" variant="outline" size="lg" className="border-white text-white hover:bg-white/10">
                            <Eye className="w-5 h-5 mr-2" />
                            Bekijk tarieven
                        </Button>
                    </div>

                    <div className="mt-8 text-sm text-astral-200">
                        Geen kredietkaart vereist • 14 dagen gratis proberen • Directe toegang tot aanbevelingen
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="py-16 px-4 bg-white dark:bg-slate-900">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">
                            Veelgestelde vragen over aanbevelingen
                        </h2>
                        <p className="text-lg text-gray-600 dark:text-gray-400">
                            Alles wat je wilt weten over onze gepersonaliseerde aanbevelingsfunctie.
                        </p>
                    </div>

                    <div className="space-y-6">
                        {[
                            {
                                question: "Hoe nauwkeurig zijn de aanbevelingen?",
                                answer: "Onze AI behaalt een nauwkeurigheid van 95% bij het matchen van aanbestedingen met bedrijfsprofielen. De aanbevelingen worden steeds beter naarmate je meer gebruikt van het platform en feedback geeft op de relevantie van projecten."
                            },
                            {
                                question: "Hoe vaak krijg ik nieuwe aanbevelingen?",
                                answer: "Je ontvangt dagelijks nieuwe aanbevelingen indien er nieuwe relevante aanbestedingen beschikbaar zijn. Je kunt ook real-time meldingen ontvangen via email of SMS wanneer er een perfect passend project verschijnt."
                            },
                            {
                                question: "Kan ik mijn voorkeuren aanpassen?",
                                answer: "Ja, je kunt altijd je bedrijfsprofiel, geografische voorkeuren, sectoren en andere criteria aanpassen. Het systeem leert ook automatisch van je gedrag - welke aanbevelingen je bekijkt, opslaat of negeert."
                            },
                            {
                                question: "Wat betekent het match-percentage?",
                                answer: "Het match-percentage geeft aan hoe goed een aanbesteding past bij je bedrijfsprofiel. Het wordt berekend op basis van sector expertise, geografische locatie, eerdere projecten, bedrijfsgrootte en andere factoren. Projecten boven 80% zijn meestal zeer relevant."
                            },
                            {
                                question: "Kan ik aanbevelingen delen met mijn team?",
                                answer: "Ja, je kunt interessante aanbevelingen gemakkelijk delen met teamleden, notities toevoegen en samen beslissen welke projecten je wilt nastreven. Alle teamleden kunnen toegang krijgen tot dezelfde aanbevelingen."
                            },
                            {
                                question: "Hoe snel zie ik nieuwe aanbestedingen?",
                                answer: "Nieuwe aanbestedingen verschijnen binnen 24 uur in je aanbevelingen nadat ze officieel gepubliceerd zijn. Voor zeer relevante projecten (match >90%) kun je direct een melding ontvangen zodat je als eerste kunt reageren."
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

                    <div className="text-center mt-12">
                        <p className="text-gray-600 dark:text-gray-400 mb-4">
                            Heb je nog andere vragen over onze aanbevelingen?
                        </p>
                        <Button href="/contact" variant="secondary">
                            <RiArrowRightLine className="w-4 h-4 mr-2" />
                            Neem contact op
                        </Button>
                    </div>
                </div>
            </section>

            {/* Final CTA Bar */}
            <section className="py-8 px-4 bg-gradient-to-r from-gray-100 to-astral-100 dark:from-slate-800 dark:to-slate-700">
                <div className="max-w-6xl mx-auto">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                        <div>
                            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                                Begin nu met gepersonaliseerde aanbevelingen
                            </h3>
                            <p className="text-gray-600 dark:text-gray-400">
                                Vergroot je klantenbestand en mis nooit meer een perfecte kans
                            </p>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-3">
                            <Button href="/contact" variant="primary">
                                <Target className="w-4 h-4 mr-2" />
                                Start vandaag
                            </Button>
                            <div className="text-center">
                                <div className="text-sm text-gray-600 dark:text-gray-400">Starter plan vanaf:</div>
                                <div className="text-xl font-bold text-gray-900 dark:text-white">€89<span className="text-sm font-normal">/maand</span></div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}