import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { AlertCircle, Calendar, Info, FileText, Car, CreditCard } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Hero Section cu Background Imagine */}
      <div className="relative rounded-2xl overflow-hidden shadow-2xl -mt-2 border border-slate-200">
        {/* Imagine de fundal (Cladire Administrativa) cu gradient */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1523292562811-8fa7962a78c8?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1OTV8MHwxfHNlYXJjaHwxfHxnb3Zlcm5tZW50JTIwYnVpbGRpbmd8ZW58MHx8fHwxNzgwMTUxMjczfDA&ixlib=rb-4.1.0&q=85')" }}
        ></div>
        {/* Gradient Overlay Albastru MAI */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#001B3A]/95 via-[#002B5C]/80 to-[#001B3A]/90 backdrop-blur-[2px]"></div>

        <div className="relative z-10 px-8 py-14 md:py-20 flex flex-col md:flex-row items-center justify-between gap-10">
          
          <div className="flex-1 text-center md:text-left">
            <div className="inline-block px-4 py-1.5 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-200 text-sm font-semibold mb-6 backdrop-blur-md">
              Servicii digitalizate pentru cetățeni
            </div>
            <h1 className="text-3xl md:text-5xl font-extrabold text-white leading-tight mb-4 drop-shadow-md">
              Programări online rapide și sigure
            </h1>
            <p className="text-blue-100 text-lg mb-8 max-w-xl leading-relaxed">
              Evitați cozile și aglomerația la ghișee. Sistemul nostru vă permite să vă alegeți data și ora exactă pentru depunerea dosarului de înmatriculare sau preschimbare a permisului.
            </p>
            <Link to="/rezervari" className="inline-flex items-center justify-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-blue-900 font-bold px-8 py-4 rounded-lg shadow-[0_0_15px_rgba(250,204,21,0.4)] transition-transform hover:scale-105">
              <Calendar className="w-5 h-5" />
              Programează-te acum
            </Link>
          </div>

          {/* Compozitie Grafica Dreapta (Carduri suprapuse) */}
          <div className="hidden md:flex flex-1 relative h-64 items-center justify-center">
            {/* Card Permis Conducere */}
            <div className="absolute right-10 top-0 w-64 h-40 bg-white/10 backdrop-blur-md border border-white/30 rounded-xl shadow-2xl p-4 transform rotate-12 hover:rotate-0 transition-all duration-500 z-10">
              <div className="flex justify-between items-start border-b border-white/20 pb-2 mb-2">
                <div className="text-[10px] font-bold text-white uppercase">Permis de Conducere</div>
                <div className="flex gap-1"><div className="w-4 h-2 bg-blue-600"></div><div className="w-4 h-2 bg-yellow-400"></div><div className="w-4 h-2 bg-red-600"></div></div>
              </div>
              <div className="flex gap-3">
                <div className="w-16 h-20 bg-slate-300/50 rounded-sm"></div>
                <div className="space-y-2 flex-1">
                  <div className="h-2 bg-white/40 rounded w-full"></div>
                  <div className="h-2 bg-white/40 rounded w-3/4"></div>
                  <div className="h-2 bg-white/40 rounded w-1/2"></div>
                </div>
              </div>
            </div>

            {/* Card Certificat Inmatriculare */}
            <div className="absolute left-10 bottom-0 w-64 h-40 bg-blue-900/40 backdrop-blur-md border border-blue-400/30 rounded-xl shadow-2xl p-4 transform -rotate-6 hover:rotate-0 transition-all duration-500 z-20">
               <div className="text-[10px] font-bold text-yellow-400 uppercase border-b border-blue-400/30 pb-2 mb-2">Certificat de Înmatriculare</div>
               <div className="space-y-3 mt-4">
                  <div className="flex justify-between"><div className="h-2 bg-blue-200/50 rounded w-1/4"></div><div className="h-2 bg-blue-200/50 rounded w-1/2"></div></div>
                  <div className="flex justify-between"><div className="h-2 bg-blue-200/50 rounded w-1/4"></div><div className="h-2 bg-blue-200/50 rounded w-1/3"></div></div>
                  <div className="flex justify-between"><div className="h-2 bg-blue-200/50 rounded w-1/4"></div><div className="h-2 bg-blue-200/50 rounded w-2/3"></div></div>
               </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <Link to="/permise" className="group">
          <Card className="border-slate-200 shadow-sm hover:shadow-xl transition-all hover:border-blue-300 h-full">
            <CardHeader className="bg-slate-50 pb-4 border-b border-slate-100 group-hover:bg-blue-50 transition-colors">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-600 rounded-lg text-white group-hover:scale-110 transition-transform">
                  <CreditCard className="w-6 h-6" />
                </div>
                <CardTitle className="text-lg text-slate-800">Permise Auto</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="pt-5">
              <p className="text-sm text-slate-600">Aflați actele necesare pentru eliberarea primului permis, preschimbarea documentului expirat sau modificarea datelor.</p>
            </CardContent>
          </Card>
        </Link>

        <Link to="/inmatriculari" className="group">
          <Card className="border-slate-200 shadow-sm hover:shadow-xl transition-all hover:border-blue-300 h-full">
            <CardHeader className="bg-slate-50 pb-4 border-b border-slate-100 group-hover:bg-blue-50 transition-colors">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-600 rounded-lg text-white group-hover:scale-110 transition-transform">
                  <Car className="w-6 h-6" />
                </div>
                <CardTitle className="text-lg text-slate-800">Înmatriculări</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="pt-5">
              <p className="text-sm text-slate-600">Informații complete despre înmatriculări permanente, radieri, numere provizorii sau transcrierea dreptului de proprietate.</p>
            </CardContent>
          </Card>
        </Link>

        <Link to="/examinari" className="group">
          <Card className="border-slate-200 shadow-sm hover:shadow-xl transition-all hover:border-blue-300 h-full">
            <CardHeader className="bg-slate-50 pb-4 border-b border-slate-100 group-hover:bg-blue-50 transition-colors">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-600 rounded-lg text-white group-hover:scale-110 transition-transform">
                  <FileText className="w-6 h-6" />
                </div>
                <CardTitle className="text-lg text-slate-800">Examinări</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="pt-5">
              <p className="text-sm text-slate-600">Structura probelor teoretice pe categorii, locațiile sălilor de testare pe calculator și documentele pentru dosar.</p>
            </CardContent>
          </Card>
        </Link>
      </div>

      <div className="bg-amber-50 rounded-xl p-6 border border-amber-200 flex gap-4 mt-8">
        <Info className="w-8 h-8 text-amber-600 flex-shrink-0" />
        <div>
          <h4 className="font-bold text-amber-900 mb-1">Anunț important privind plățile</h4>
          <p className="text-sm text-amber-800 leading-relaxed">
            Contravaloarea documentelor (permise, certificate, plăcuțe) se poate achita rapid și sigur prin internet banking, mandate poștale sau direct pe <a href="https://www.ghiseul.ro" target="_blank" rel="noreferrer" className="font-bold underline hover:text-amber-700">ghișeul.ro</a>. Vă rugăm să aveți la dumneavoastră dovada plății în momentul prezentării la ghișeu.
          </p>
        </div>
      </div>
    </div>
  );
}
