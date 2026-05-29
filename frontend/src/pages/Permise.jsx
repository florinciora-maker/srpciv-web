import React from 'react';
import { Card, CardContent } from "../components/ui/card";
import { CheckCircle2, AlertTriangle, FileText } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../components/ui/dialog";

export default function Permise() {
  const preschimbareOptions = [
    {
      id: 'expirat',
      title: 'Expirat / deteriorat',
      desc: 'Pentru permisele care și-au pierdut valabilitatea administrativă sau sunt deteriorate.',
      docs: [
        'Cererea tip (se primește și se completează la ghișeu)',
        'Actul de identitate, în original și copie',
        'Dovada plății taxei pentru permisul de conducere (89 lei)',
        'Permisul de conducere vechi (în original)',
        'Fișa medicală emisă de o unitate autorizată (doar în cazul permiselor expirate)'
      ]
    },
    {
      id: 'pierdut',
      title: 'Pierdut / furat (model vechi/nou)',
      desc: 'Eliberarea unui duplicat în cazul pierderii, furtului sau distrugerii.',
      docs: [
        'Cererea tip (se primește și se completează la ghișeu)',
        'Actul de identitate, în original și copie',
        'Dovada plății taxei pentru permisul de conducere (89 lei)',
        'Declarație pe proprie răspundere privind pierderea/furtul (se completează la ghișeu)'
      ]
    },
    {
      id: 'strain',
      title: 'Preschimbare permis străin',
      desc: 'Pentru cetățenii care dețin permise emise de alte state.',
      docs: [
        'Cererea tip (se primește și se completează la ghișeu)',
        'Actul de identitate, în original și copie',
        'Permisul de conducere străin (original)',
        'Traducere legalizată a permisului de conducere (după caz)',
        'Dovada plății taxei pentru permisul de conducere (89 lei)',
        'Fișa medicală (după caz, în funcție de tratatele bilaterale)'
      ]
    },
    {
      id: 'date',
      title: 'Modificare date personale',
      desc: 'Schimbarea numelui în urma căsătoriei, divorțului etc.',
      docs: [
        'Cererea tip (se primește și se completează la ghișeu)',
        'Actul de identitate, în original și copie',
        'Documentul care atestă schimbarea datelor (ex: certificat căsătorie/divorț) în original și copie',
        'Dovada plății taxei pentru permisul de conducere (89 lei)',
        'Permisul de conducere actual (în original)'
      ]
    }
  ];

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
          Faceți click pe oricare dintre situațiile de mai jos pentru a vedea lista completă de documente necesare:
        </p>
        
        <div className="grid md:grid-cols-2 gap-4">
          {preschimbareOptions.map((opt) => (
            <Dialog key={opt.id}>
              <DialogTrigger asChild>
                <div className="bg-white border rounded-lg p-4 shadow-sm hover:border-blue-300 hover:bg-blue-50/50 transition-colors cursor-pointer group text-left">
                  <h4 className="font-semibold text-blue-700 mb-2 group-hover:text-blue-800">{opt.title}</h4>
                  <p className="text-sm text-slate-500">{opt.desc}</p>
                </div>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md bg-white">
                <DialogHeader>
                  <DialogTitle className="text-xl text-blue-900">{opt.title}</DialogTitle>
                  <DialogDescription className="text-slate-500 mt-2">
                    Documentele necesare la ghișeu pentru această operațiune:
                  </DialogDescription>
                </DialogHeader>
                <div className="mt-4">
                  <ul className="space-y-3 m-0 list-none p-0">
                    {opt.docs.map((doc, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <FileText className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                        <span className="text-slate-700 text-sm font-medium">{doc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </DialogContent>
            </Dialog>
          ))}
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
