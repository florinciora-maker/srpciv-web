import React from 'react';
import { Card, CardContent } from "../components/ui/card";
import { Car, ArrowRightLeft, FileX, RefreshCw } from 'lucide-react';

export default function Inmatriculari() {
  const servicii = [
    {
      title: "Înmatriculări permanente",
      icon: Car,
      desc: "Înmatricularea autovehiculelor noi sau second-hand provenite din țară sau import.",
    },
    {
      title: "Transcrierea de proprietate",
      icon: ArrowRightLeft,
      desc: "Trecerea autovehiculului de pe un proprietar pe altul (vânzare-cumpărare).",
    },
    {
      title: "Radieri autovehicule",
      icon: FileX,
      desc: "Radierea la cerere, pentru dezmembrare, export sau în urma unui furt.",
    },
    {
      title: "Preschimbări C.I.",
      icon: RefreshCw,
      desc: "Eliberarea unui nou certificat de înmatriculare în caz de pierdere/furt/deteriorare.",
    }
  ];

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h1 className="text-3xl font-bold text-slate-800 border-b pb-4">Înmatriculări autovehicule</h1>
      
      <p className="text-slate-600 text-lg">
        Autovehiculele, din punct de vedere al proprietății sau al înmatriculării pot trece prin diferite stări, după cum urmează:
      </p>

      <div className="grid md:grid-cols-2 gap-6 mt-8">
        {servicii.map((item, index) => (
          <Card key={index} className="group hover:border-blue-500 transition-colors cursor-pointer shadow-sm hover:shadow-md">
            <CardContent className="p-6 flex items-start gap-4">
              <div className="p-3 bg-blue-50 rounded-lg group-hover:bg-blue-100 group-hover:text-blue-700 transition-colors text-blue-600">
                <item.icon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-800 mb-1">{item.title}</h3>
                <p className="text-sm text-slate-500">{item.desc}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-8 space-y-6">
        <div>
          <h3 className="text-xl font-semibold text-slate-800 mb-4 pb-2 border-b border-slate-100">Din punct de vedere al proprietății:</h3>
          <ul className="list-disc list-inside text-slate-700 space-y-2 ml-4">
            <li>Transcrierea de proprietate (cumpărare din România)</li>
            <li>Radierea (scoaterea din evidență)</li>
            <li>Preschimbarea certificatului de înmatriculare (modificare date)</li>
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-semibold text-slate-800 mb-4 pb-2 border-b border-slate-100">Din punct de vedere al înmatriculării (proveniență):</h3>
          <ul className="list-disc list-inside text-slate-700 space-y-2 ml-4">
            <li>Înmatriculări permanente (auto din import / noi)</li>
            <li>Înmatriculări temporare (leasing / import provizoriu)</li>
            <li>Înmatriculări provizorii (numere roșii)</li>
            <li>Înmatriculări pentru probe</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
