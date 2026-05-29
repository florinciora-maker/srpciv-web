import React from 'react';
import { Clock, Calendar, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";

export default function Program() {
  const scheduleData = [
    {
      title: "Secretariat / Primiri și eliberări documente",
      schedule: [
        { days: "Luni - Marți - Miercuri - Joi", hours: "08:30 - 16:30" },
        { days: "Vineri", hours: "08:30 - 14:00" }
      ]
    },
    {
      title: "Înmatriculări Autovehicule",
      subtitle: "Primiri documente (Definitive, Radieri, Provizorii)",
      schedule: [
        { days: "Luni - Marți - Miercuri - Joi", hours: "08:30 - 16:30" },
        { days: "Vineri", hours: "08:30 - 14:00" }
      ]
    },
    {
      title: "Eliberări Documente",
      subtitle: "Cărți de identitate a vehiculelor, dovezi înlocuitoare, plăci cu numere",
      schedule: [
        { days: "Luni - Marți - Joi", hours: "14:30 - 16:30" },
        { days: "Miercuri", hours: "14:30 - 18:30" },
        { days: "Vineri", hours: "12:00 - 14:00" }
      ]
    },
    {
      title: "Permise de Conducere și Examinări",
      subtitle: "Primiri documente, examinări proba teoretică (sală), programări proba practică",
      schedule: [
        { days: "Luni - Marți - Miercuri - Joi", hours: "08:30 - 16:30" },
        { days: "Vineri", hours: "08:30 - 14:00" }
      ]
    }
  ];

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center gap-3 border-b pb-4">
        <Clock className="w-8 h-8 text-blue-600" />
        <h1 className="text-3xl font-bold text-slate-800">Program de lucru cu publicul</h1>
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 flex gap-3 text-amber-800 text-sm my-6">
        <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
        <p>Vă rugăm să respectați programul afișat pentru fiecare tip de operațiune în parte. Accesul la ghișee se face pe baza programărilor online acolo unde este specificat.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {scheduleData.map((item, index) => (
          <Card key={index} className="shadow-sm border-slate-200 overflow-hidden">
            <div className="h-2 bg-blue-600 w-full"></div>
            <CardHeader className="bg-slate-50 pb-4">
              <CardTitle className="text-lg text-blue-900">{item.title}</CardTitle>
              {item.subtitle && <p className="text-xs text-slate-500 mt-1 font-medium">{item.subtitle}</p>}
            </CardHeader>
            <CardContent className="pt-4">
              <ul className="space-y-3">
                {item.schedule.map((sch, i) => (
                  <li key={i} className="flex justify-between items-center border-b border-slate-100 last:border-0 pb-2 last:pb-0">
                    <span className="font-semibold text-slate-700 text-sm flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-slate-400" />
                      {sch.days}
                    </span>
                    <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-bold">
                      {sch.hours}
                    </span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
