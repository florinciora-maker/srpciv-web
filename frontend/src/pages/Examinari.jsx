import React from 'react';
import { Card, CardContent } from "../components/ui/card";
import { Monitor, FileText, CheckSquare, Clock } from 'lucide-react';

export default function Examinari() {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h1 className="text-3xl font-bold text-slate-800 border-b pb-4">Examinări</h1>
      
      <div className="bg-blue-600 text-white rounded-xl p-6 shadow-md mb-8">
        <h2 className="text-xl font-semibold mb-2 flex items-center gap-2">
          <Monitor className="w-6 h-6 text-yellow-400" />
          Examinare pe calculator on-line
        </h2>
        <p className="text-blue-100 mt-2">
          Începând cu data de 10.09.2008, la Serviciului public comunitar regim permise de conducere și înmatriculare a vehiculelor din cadrul Instituției Prefectului - județul GORJ, activitatea de examinare la proba teoretică în vederea obținerii permisului de conducere se desfășoară pe un nr. de stații de examinare pe calculator.
        </p>
      </div>

      <div className="space-y-6 text-slate-700">
        <p className="leading-relaxed">
          Pentru programarea la examen în vederea obținerii permisului de conducere, candidații trebuie să se prezinte la sediul S.P.C.R.P.C.I.V. Gorj din mun. Tg-Jiu str. Victoriei nr. 2-4 în zilele de luni-joi, între orele 08.30 - 15.30, respectiv vineri 08.30 - 12.30 cu dosarul personal. Cu această ocazie se va efectua achiziția de imagine pentru emiterea documentului (în cazul în care este declarat admis atât la proba teoretică cât și practică).
        </p>

        <p className="leading-relaxed font-medium">
          Programarea se va efectua la o anumită dată, numai la proba practică, dată până la care candidatul trebuie să susțină proba teoretică.
        </p>

        <div className="bg-slate-50 border border-slate-200 rounded-lg p-5">
          <h3 className="font-semibold text-slate-800 flex items-center gap-2 mb-3">
            <Clock className="w-5 h-5 text-slate-500" />
            Condiții de reexaminare
          </h3>
          <p className="text-sm">
            Persoana declarată „RESPINS” se poate programa la un nou examen <strong>după cel puțin 15 zile</strong> de la data la care a fost declarată „RESPINS”, dar nu mai târziu de un an de la absolvirea cursurilor, în caz contrar urmând să efectueze un nou curs de pregătire.
          </p>
        </div>

        <h3 className="text-xl font-semibold text-slate-800 mt-8 mb-4">Structura probei teoretice pe categorii:</h3>
        
        <div className="grid sm:grid-cols-2 gap-4">
          <Card>
            <CardContent className="p-4 flex gap-4 items-start">
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                <span className="font-bold text-blue-700">A</span>
              </div>
              <div>
                <h4 className="font-semibold">Categoriile A, A1, A2, AM</h4>
                <p className="text-sm text-slate-500 mt-1">20 de întrebări, timp alocat: 20 minute.</p>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4 flex gap-4 items-start">
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                <span className="font-bold text-blue-700">B</span>
              </div>
              <div>
                <h4 className="font-semibold">Categoriile B, B1</h4>
                <p className="text-sm text-slate-500 mt-1">26 de întrebări, timp alocat: 30 minute.</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 flex gap-4 items-start">
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                <span className="font-bold text-blue-700">C</span>
              </div>
              <div>
                <h4 className="font-semibold">Categoriile C, C1, Tr</h4>
                <p className="text-sm text-slate-500 mt-1">26 de întrebări, timp alocat: 30 minute.</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 flex gap-4 items-start">
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                <span className="font-bold text-blue-700">D</span>
              </div>
              <div>
                <h4 className="font-semibold">Categoriile D, D1, Tb, Tv</h4>
                <p className="text-sm text-slate-500 mt-1">26 de întrebări, timp alocat: 30 minute.</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
