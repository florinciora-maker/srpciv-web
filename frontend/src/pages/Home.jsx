import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { AlertCircle, Calendar, Info } from 'lucide-react';

export default function Home() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-3xl font-bold text-slate-800 mb-2 border-b pb-4">Bun venit</h1>
        <p className="text-slate-600 mt-4 leading-relaxed">
          Serviciul Public Comunitar Regim Permise de Conducere și Înmatriculare a Vehiculelor Gorj 
          vă pune la dispoziție informații și servicii online pentru a facilita interacțiunea cetățenilor cu instituția noastră.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card className="border-blue-100 shadow-md hover:shadow-lg transition-shadow">
          <CardHeader className="bg-blue-50/50 pb-4">
            <div className="flex items-center gap-2">
              <Calendar className="text-blue-600 w-5 h-5" />
              <CardTitle className="text-lg text-blue-900">Programare Online</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="pt-4">
            <p className="text-sm text-slate-600 mb-4">
              Evitați aglomerația și programați-vă vizita la ghișeu utilizând platforma noastră de rezervări online.
            </p>
            <a href="/rezervari" className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-blue-600 text-white hover:bg-blue-700 h-10 px-4 py-2 w-full">
              Către platforma de programări
            </a>
          </CardContent>
        </Card>

        <Card className="border-slate-200 shadow-sm">
          <CardHeader className="bg-slate-50 pb-4">
            <div className="flex items-center gap-2">
              <AlertCircle className="text-amber-500 w-5 h-5" />
              <CardTitle className="text-lg text-slate-800">Ultimele noutăți</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="pt-4 space-y-4">
            <div className="border-l-2 border-blue-500 pl-4 py-1">
              <span className="text-xs font-semibold text-blue-600 mb-1 block">15 Mai 2026</span>
              <p className="text-sm text-slate-700 font-medium hover:text-blue-700 cursor-pointer">
                Punerea în funcțiune a noului sistem online pentru programări la examinarea auto
              </p>
            </div>
            <div className="border-l-2 border-slate-300 pl-4 py-1">
              <span className="text-xs font-semibold text-slate-500 mb-1 block">10 Aprilie 2026</span>
              <p className="text-sm text-slate-600 hover:text-blue-700 cursor-pointer">
                Modificări privind actele necesare pentru preschimbarea permisului de conducere
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="bg-blue-50 rounded-xl p-6 border border-blue-100 flex gap-4 mt-8">
        <Info className="w-8 h-8 text-blue-600 flex-shrink-0" />
        <div>
          <h4 className="font-semibold text-blue-900 mb-1">Informații Utile</h4>
          <p className="text-sm text-blue-800">
            Pentru orice nelămuriri sau informații suplimentare, vă rugăm să consultați secțiunile dedicate din meniul alăturat sau să ne contactați telefonic în timpul programului de lucru.
          </p>
        </div>
      </div>
    </div>
  );
}
