import React from 'react';
import { Card, CardContent } from "../components/ui/card";
import { CheckCircle2, AlertTriangle } from 'lucide-react';

export default function Permise() {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h1 className="text-3xl font-bold text-slate-800 border-b pb-4">Permise de conducere</h1>
      
      <div className="prose prose-slate max-w-none">
        <p className="text-slate-600 text-lg">
          Permisul de conducere este obținut în urma susținerii unor probe teoretice și practice în urma cărora solicitanții sunt declarați admiși.
        </p>

        <h3 className="text-xl font-semibold text-slate-800 mt-8 mb-4">Documentele necesare privind obținerea primului permis:</h3>
        <Card className="bg-slate-50/50 border-slate-200 shadow-sm mb-6">
          <CardContent className="pt-6">
            <ul className="space-y-3 m-0 list-none p-0">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                <span className="text-slate-700">Cererea tip (se primește și se completează la ghișeu)</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                <span className="text-slate-700">Actul de identitate, în original și copie</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                <span className="text-slate-700">Dovada plății taxei pentru permisul de conducere</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                <span className="text-slate-700">Fișa medicală în original (valabilă 1 an)</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                <span className="text-slate-700">Certificatul de cazier judiciar (valabil 6 luni)</span>
              </li>
            </ul>
          </CardContent>
        </Card>

        <h3 className="text-xl font-semibold text-slate-800 mt-8 mb-4">Preschimbarea permisului de conducere:</h3>
        <p className="text-slate-600 mb-4">
          Documentele și informațiile necesare privind preschimbarea permisului se pot consulta la următoarele secțiuni, în funcție de situație:
        </p>
        
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-white border rounded-lg p-4 shadow-sm hover:border-blue-300 transition-colors cursor-pointer">
            <h4 className="font-semibold text-blue-700 mb-2">Expirat / deteriorat</h4>
            <p className="text-sm text-slate-500">Pentru permisele care și-au pierdut valabilitatea administrativă.</p>
          </div>
          <div className="bg-white border rounded-lg p-4 shadow-sm hover:border-blue-300 transition-colors cursor-pointer">
            <h4 className="font-semibold text-blue-700 mb-2">Pierdut / furat (model vechi/nou)</h4>
            <p className="text-sm text-slate-500">Eliberarea unui duplicat în cazul pierderii, furtului sau distrugerii.</p>
          </div>
          <div className="bg-white border rounded-lg p-4 shadow-sm hover:border-blue-300 transition-colors cursor-pointer">
            <h4 className="font-semibold text-blue-700 mb-2">Preschimbare permis străin</h4>
            <p className="text-sm text-slate-500">Pentru cetățenii care dețin permise emise de alte state.</p>
          </div>
          <div className="bg-white border rounded-lg p-4 shadow-sm hover:border-blue-300 transition-colors cursor-pointer">
            <h4 className="font-semibold text-blue-700 mb-2">Modificare date personale</h4>
            <p className="text-sm text-slate-500">Schimbarea numelui în urma căsătoriei, divorțului etc.</p>
          </div>
        </div>

        <div className="mt-8 bg-amber-50 border border-amber-200 rounded-lg p-4 flex gap-3">
          <AlertTriangle className="w-6 h-6 text-amber-600 flex-shrink-0" />
          <p className="text-sm text-amber-800 m-0">
            <strong>Atenție:</strong> Fotografia titularului se preia direct la ghișeu în momentul depunerii documentelor. Prezența personală este obligatorie.
          </p>
        </div>
      </div>
    </div>
  );
}
