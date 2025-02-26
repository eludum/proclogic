"use client"

import { RiAddLine, RiBuildingLine, RiChatSmile2Line, RiCheckLine, RiMapPinLine, RiStarFill, RiTimeLine } from '@remixicon/react';
import { Button } from '../Button';

const opportunities = [
  {
    id: 'a87c2536-4251-58d2-cd32-xxxxxx',
    title: 'Raamovereenkomst periodiek onderhoud gemeentelijke gebouwen',
    subtitle: 'Meerjarig contract voor terugkerende bouwwerkzaamheden',
    organization: 'Gemeente Antwerpen',
    cpvCode: '45000000-7',
    sector: 'Bouwwerkzaamheden',
    region: 'Antwerpen',
    published: '15/02/2025',
    dueDate: '20/03/2025',
    active: true,
    isRecommended: true,
    timeRemaining: '3 weken resterend',
    description: 'Deze aanbesteding betreft een raamovereenkomst voor periodieke onderhoudswerkzaamheden aan diverse gemeentelijke gebouwen in Antwerpen. De werkzaamheden omvatten schilderwerk, kleine renovaties, installatiewerkzaamheden en structurele reparaties. De overeenkomst heeft een looptijd van 4 jaar met jaarlijkse evaluatiemomenten.'
  }
]

interface Opportunity {
  id: string;
  title: string;
  subtitle: string;
  organization: string;
  cpvCode: string;
  sector: string;
  region: string;
  published: string;
  dueDate: string;
  active: boolean;
  isRecommended: boolean;
  timeRemaining: string;
  description: string;
}

const OpportunityCard = ({ opportunity }: { opportunity: Opportunity }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow dark:bg-gray-900 dark:border-gray-800">
      {/* Status bar */}
      <div className="flex justify-between items-center px-4 py-2 bg-emerald-500 text-white dark:bg-emerald-600">
        <div className="flex items-center gap-1 text-sm font-medium">
          <RiCheckLine className="size-4" />
          <span>Actieve Aanbesteding</span>
        </div>
        <div className="bg-white text-indigo-600 rounded-full px-3 py-1 text-xs font-medium flex items-center gap-1 dark:bg-gray-800 dark:text-indigo-300">
          <span>ProcLogic Aanbevolen</span>
        </div>
      </div>

      {/* Recommendation banner */}
      {opportunity.isRecommended && (
        <div className="bg-indigo-50 px-4 py-2 flex items-center gap-2 text-sm text-indigo-700 border-b border-indigo-100 dark:bg-indigo-900/30 dark:text-indigo-300 dark:border-indigo-800/50">
          <RiStarFill className="size-4 text-amber-500" />
          <span>ProcLogic AI beveelt deze publicatie aan voor uw bedrijf</span>
          <span className="text-indigo-500 text-xs">gebaseerd op uw profiel en eerdere activiteit.</span>
        </div>
      )}

      {/* Main content */}
      <div className="p-5">
        <div className="flex justify-between">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">{opportunity.title}</h3>
          <div className="bg-emerald-100 text-emerald-800 rounded-full px-3 py-1 text-xs font-medium flex items-center gap-1 dark:bg-emerald-900/40 dark:text-emerald-300">
            <RiTimeLine className="size-3.5" />
            <span>{opportunity.timeRemaining}</span>
          </div>
        </div>
        <p className="text-gray-600 mt-1 text-sm dark:text-gray-400">{opportunity.subtitle}</p>
        <p className="text-xs text-gray-500 mt-1 dark:text-gray-500">ID: {opportunity.id}</p>

        <div className="mt-4 grid grid-cols-2 gap-y-3 gap-x-2">
          <div className="flex items-start gap-2">
            <RiBuildingLine className="size-5 text-indigo-500 mt-0.5 dark:text-indigo-400" />
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400">Organisatie:</p>
              <p className="text-sm font-medium text-gray-900 dark:text-gray-300">{opportunity.organization}</p>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <div className="size-5 flex items-center justify-center text-indigo-500 mt-0.5 dark:text-indigo-400">#</div>
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400">CPV Code:</p>
              <p className="text-sm font-medium text-gray-900 dark:text-gray-300">{opportunity.cpvCode}</p>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <div className="size-5 flex items-center justify-center text-indigo-500 mt-0.5 dark:text-indigo-400">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-5">
                <path d="M3.375 4.5C2.339 4.5 1.5 5.34 1.5 6.375V13.5h12V6.375c0-1.036-.84-1.875-1.875-1.875h-8.25zM13.5 15h-12v2.625c0 1.035.84 1.875 1.875 1.875h8.25c1.035 0 1.875-.84 1.875-1.875V15z" />
                <path d="M8.25 19.5a1.5 1.5 0 10-3 0 1.5 1.5 0 003 0zM15.75 6.75a.75.75 0 00-.75.75v11.25c0 .087.015.17.042.248a3 3 0 015.958.464c.853-.175 1.522-.935 1.464-1.883a18.659 18.659 0 00-3.732-10.104 1.837 1.837 0 00-1.47-.725H15.75z" />
                <path d="M19.5 19.5a1.5 1.5 0 10-3 0 1.5 1.5 0 003 0z" />
              </svg>
            </div>
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400">Sector:</p>
              <p className="text-sm font-medium text-gray-900 dark:text-gray-300">{opportunity.sector}</p>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <RiMapPinLine className="size-5 text-indigo-500 mt-0.5 dark:text-indigo-400" />
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400">Regio:</p>
              <p className="text-sm font-medium text-gray-900 dark:text-gray-300">{opportunity.region}</p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4 mt-5 text-sm">
          <div className="flex items-center gap-1.5">
            <div className="size-8 flex items-center justify-center rounded-full bg-indigo-50 text-indigo-600 dark:bg-indigo-900/40 dark:text-indigo-300">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-4">
                <path fillRule="evenodd" d="M6.75 2.25A.75.75 0 017.5 3v1.5h9V3A.75.75 0 0117.25 2.25c.69 0 1.25.56 1.25 1.25v1.5a1.5 1.5 0 011.5 1.5v1.5a.75.75 0 01-1.5 0V6.5H5.5v12h13V9.25a.75.75 0 011.5 0V18.5a1.5 1.5 0 01-1.5 1.5h-13a1.5 1.5 0 01-1.5-1.5v-13a1.5 1.5 0 011.5-1.5V3a.75.75 0 01.75-.75zm5.5 4.75h3a.75.75 0 010 1.5h-3a.75.75 0 010-1.5zM6.75 9a.75.75 0 01.75.75v.5a.75.75 0 01-1.5 0v-.5A.75.75 0 016.75 9zm0 3a.75.75 0 01.75.75v.5a.75.75 0 01-1.5 0v-.5A.75.75 0 016.75 12zm0 3a.75.75 0 01.75.75v.5a.75.75 0 01-1.5 0v-.5a.75.75 0 01.75-.75zm3-6a.75.75 0 01.75.75v.5a.75.75 0 01-1.5 0v-.5A.75.75 0 019.75 9zm0 3a.75.75 0 01.75.75v.5a.75.75 0 01-1.5 0v-.5a.75.75 0 01.75-.75zm0 3a.75.75 0 01.75.75v.5a.75.75 0 01-1.5 0v-.5a.75.75 0 01.75-.75zm3-6a.75.75 0 01.75.75v.5a.75.75 0 01-1.5 0v-.5A.75.75 0 0112.75 9zm0 3a.75.75 0 01.75.75v.5a.75.75 0 01-1.5 0v-.5a.75.75 0 01.75-.75zm0 3a.75.75 0 01.75.75v.5a.75.75 0 01-1.5 0v-.5a.75.75 0 01.75-.75zm3-6a.75.75 0 01.75.75v.5a.75.75 0 01-1.5 0v-.5A.75.75 0 0115.75 9zm0 3a.75.75 0 01.75.75v.5a.75.75 0 01-1.5 0v-.5a.75.75 0 01.75-.75z" clipRule="evenodd" />
              </svg>
            </div>
            <span className="text-gray-700 dark:text-gray-300">Gepubliceerd: {opportunity.published}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="size-8 flex items-center justify-center rounded-full bg-amber-50 text-amber-600 dark:bg-amber-900/40 dark:text-amber-300">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-4">
                <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zM12.75 6a.75.75 0 00-1.5 0v6c0 .414.336.75.75.75h4.5a.75.75 0 000-1.5h-3.75V6z" clipRule="evenodd" />
              </svg>
            </div>
            <span className="text-gray-700 dark:text-gray-300">Deadline: {opportunity.dueDate}</span>
          </div>
        </div>

        <div className="mt-6 flex justify-between gap-4">
          <Button disabled variant="secondary" className="w-1/2 gap-2 group">
            <RiAddLine className="size-5 transition-transform group-hover:scale-110" />
            <span>Toevoegen aan Pipeline</span>
          </Button>
          <Button disabled className="w-1/2 gap-2 bg-indigo-600 hover:bg-indigo-700 group">
            <RiChatSmile2Line className="size-5 transition-transform group-hover:scale-110" />
            <span>ProcLogic AI Chat</span>
          </Button>
        </div>
      </div>
    </div>
  )
}

export default function OpportunitiesSection() {
  return (
    <section className="mx-auto w-full max-w-6xl px-3 mt-32 mb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-50">
            Actuele Aanbestedingen
          </h2>
          <p className="mt-2 text-lg text-gray-600 dark:text-gray-400">
            Recent gepubliceerde opdrachten die passen bij uw profiel
          </p>
        </div>
      </div>

      <div className="bg-indigo-50 p-6 rounded-xl mb-8 border border-indigo-100 dark:bg-indigo-950/30 dark:border-indigo-900">
        <h3 className="font-semibold text-xl text-indigo-700 mb-2 dark:text-indigo-300">Zo werkt ProcLogic</h3>
        <p className="text-indigo-700 dark:text-indigo-300">
          ProcLogic analyseert duizenden aanbestedingen en matcht deze met uw bedrijfsprofiel.
          Hieronder ziet u relevante aanbestedingen die onze AI voor u heeft geselecteerd. Klik op "ProcLogic AI Chat"
          om direct vragen te stellen over de aanbesteding of gebruik "Toevoegen aan Pipeline" om deze op te slaan en later te bewerken.
        </p>
        <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="flex items-start gap-2">
            <div className="bg-indigo-100 text-indigo-700 rounded-full size-6 flex items-center justify-center font-semibold shrink-0 dark:bg-indigo-900 dark:text-indigo-300">1</div>
            <p className="text-indigo-600 dark:text-indigo-400">ProcLogic selecteert automatisch aanbestedingen die bij u passen</p>
          </div>
          <div className="flex items-start gap-2">
            <div className="bg-indigo-100 text-indigo-700 rounded-full size-6 flex items-center justify-center font-semibold shrink-0 dark:bg-indigo-900 dark:text-indigo-300">2</div>
            <p className="text-indigo-600 dark:text-indigo-400">Gebruik AI Chat om direct inzicht te krijgen in de aanbesteding</p>
          </div>
          <div className="flex items-start gap-2">
            <div className="bg-indigo-100 text-indigo-700 rounded-full size-6 flex items-center justify-center font-semibold shrink-0 dark:bg-indigo-900 dark:text-indigo-300">3</div>
            <p className="text-indigo-600 dark:text-indigo-400">Voeg kansrijke aanbestedingen toe aan uw pipeline en win meer opdrachten</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {opportunities.map((opportunity) => (
          <OpportunityCard key={opportunity.id} opportunity={opportunity} />
        ))}
      </div>

    </section>
  )
}