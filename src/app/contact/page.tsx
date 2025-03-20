"use client"

import { Button } from "@/components/Button";
import { Calendar, HelpCircle, Mail, Phone, ShoppingCart } from "lucide-react";

export default function ContactPage() {
    return (
        <div className="bg-white dark:bg-gray-900">
            <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:py-24 lg:px-8">

                <div className="text-center mt-10 mb-8">
                    <h1 className="mt-2 inline-block bg-gradient-to-br from-astral-700 to-astral-500 bg-clip-text py-2 text-4xl font-bold tracking-tighter text-transparent sm:text-6xl md:text-6xl dark:from-astral-400 dark:to-astral-300">
                        Neem contact met ons op
                    </h1>
                    <p className="mt-6 max-w-2xl mx-auto text-lg text-gray-700 dark:text-gray-400">
                        Heb je vragen over ProcLogic of wil je meer weten over hoe wij je kunnen helpen met aanbestedingen?
                        <br /> <br />
                        We staan klaar om je te helpen.
                    </p>
                </div>

                {/* Enhanced CTA Button Section with Arrows */}
                <div className="relative flex flex-col items-center justify-center mb-6 mt-3">
                    {/* Button with animation and enhanced styling */}
                    <Button
                        className="transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl px-8 py-4 text-lg font-bold rounded-xl bg-gradient-to-r from-astral-600 to-astral-500 hover:from-astral-500 hover:to-astral-600 dark:from-astral-500 dark:to-astral-400 dark:hover:from-astral-400 dark:hover:to-astral-500 flex items-center justify-center gap-3"
                        type="button"
                        onClick={() => window.open("https://calendly.com/koselogic-info/30min", "_blank")}
                    >
                        <Calendar className="h-5 w-5" />
                        Plan een demo gesprek
                    </Button>

                    {/* Hint text below */}
                    <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">
                        Ontvang een persoonlijke demonstratie van onze software
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-4xl mx-auto">
                    {/* Sales Contact */}
                    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-8 border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow duration-300">
                        <div className="flex flex-col items-center text-center">
                            <div className="rounded-full bg-astral-100 dark:bg-astral-900/30 p-4 mb-5">
                                <ShoppingCart className="h-8 w-8 text-astral-600 dark:text-astral-400" />
                            </div>

                            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                                Aankoop &amp; Offertes
                            </h2>

                            <p className="text-gray-600 dark:text-gray-300 mb-6">
                                Voor vragen over prijzen, abonnementen of het aanvragen van een offerte
                            </p>

                            <div className="space-y-3 w-full">
                                <a
                                    href="mailto:sales@proclogic.be"
                                    className="flex items-center justify-center space-x-2 text-astral-600 dark:text-astral-400 hover:text-astral-700 dark:hover:text-astral-300 font-medium"
                                >
                                    <Mail className="h-5 w-5" />
                                    <span>sales@proclogic.be</span>
                                </a>

                                <a
                                    href="tel:+32489895836"
                                    className="flex items-center justify-center space-x-2 text-astral-600 dark:text-astral-400 hover:text-astral-700 dark:hover:text-astral-300 font-medium"
                                >
                                    <Phone className="h-5 w-5" />
                                    <span>+32 489 89 58 36</span>
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* General Info Contact */}
                    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-8 border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow duration-300">
                        <div className="flex flex-col items-center text-center">
                            <div className="rounded-full bg-astral-100 dark:bg-astral-900/30 p-4 mb-5">
                                <HelpCircle className="h-8 w-8 text-astral-600 dark:text-astral-400" />
                            </div>

                            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                                Algemene Informatie
                            </h2>

                            <p className="text-gray-600 dark:text-gray-300 mb-6">
                                Voor algemene vragen, support of meer informatie over onze diensten
                            </p>

                            <div className="space-y-3 w-full">
                                <a
                                    href="mailto:info@proclogic.be"
                                    className="flex items-center justify-center space-x-2 text-astral-600 dark:text-astral-400 hover:text-astral-700 dark:hover:text-astral-300 font-medium"
                                >
                                    <Mail className="h-5 w-5" />
                                    <span>info@proclogic.be</span>
                                </a>

                                <a
                                    href="tel:+32489895836"
                                    className="flex items-center justify-center space-x-2 text-astral-600 dark:text-astral-400 hover:text-astral-700 dark:hover:text-astral-300 font-medium"
                                >
                                    <Phone className="h-5 w-5" />
                                    <span>+32 489 89 58 36</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}