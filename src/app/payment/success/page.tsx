import React from 'react';
import { redirect } from 'next/navigation';
import Link from 'next/link';

interface SuccessProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function Success({ searchParams }: SuccessProps) {
  const params = await searchParams;
  const session_id = params.session_id as string | undefined;

  if (!session_id) {
    return redirect('/');
  }

  return (
    <div className="dark:from-gray-900 dark:to-gray-950 flex items-center justify-center p-2">
      <div className="max-w-4xl w-full mx-auto bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
        <div className="bg-astral-600 dark:bg-astral-700 p-6">
          <div className="flex justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h1 className="text-white text-center font-bold text-2xl mt-4">Betaling succesvol!</h1>
        </div>
        
        <div className="p-6 md:p-8">
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="font-semibold text-xl text-gray-800 dark:text-gray-100">Dank je voor het vertrouwen in ProcLogic</h2>
              <p className="text-gray-600 dark:text-gray-300 mt-2">Jouw abonnement is nu actief</p>
            </div>
            
            <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 border border-gray-200 dark:border-gray-600">
              <h3 className="font-medium text-gray-900 dark:text-gray-100">Volgende stappen:</h3>
              <ul className="mt-2 space-y-2 text-gray-700 dark:text-gray-300">
                <li className="flex items-start">
                  <svg className="h-5 w-5 text-astral-500 mr-2 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                  </svg>
                  <span>Controleer je inbox voor een uitnodiging om jouw gebruikersaccount te finaliseren</span>
                </li>
                <li className="flex items-start">
                  <svg className="h-5 w-5 text-astral-500 mr-2 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2" />
                  </svg>
                  <span>Voltooi jouw registratie door je bedrijfsgegevens in te vullen</span>
                </li>
                <li className="flex items-start">
                  <svg className="h-5 w-5 text-astral-500 mr-2 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  <span>Begin met het ontdekken van relevante aanbestedingen voor jouw bedrijf</span>
                </li>
              </ul>
            </div>

            <div className="bg-astral-50 dark:bg-astral-900/30 rounded-lg p-4 border border-astral-100 dark:border-astral-800 text-center">
              <p className="text-gray-700 dark:text-gray-300">
                Geen uitnodiging ontvangen? Check zeker je spamfolder! <br /> Nog altijd niet aangekomen?  <br /> Neem contact op via <a href="mailto:sales@proclogic.be" className="text-astral-600 dark:text-astral-400 font-medium hover:underline">sales@proclogic.be</a>
              </p>
            </div>
            
            <div className="text-center pt-2">
              <Link href="/" className="inline-flex items-center text-astral-600 dark:text-astral-400 font-medium hover:underline">
                <svg className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Terug naar de homepage
              </Link>
            </div>
          </div>
        </div>
        
        <div className="bg-gray-50 dark:bg-gray-700 px-6 py-4 border-t border-gray-200 dark:border-gray-600">
          <p className="text-center text-gray-600 dark:text-gray-400 text-sm">
            Voor vragen kunt u contact opnemen via <a href="mailto:info@proclogic.be" className="text-astral-600 dark:text-astral-400 hover:underline">info@proclogic.be</a>
          </p>
        </div>
      </div>
    </div>
  );
}