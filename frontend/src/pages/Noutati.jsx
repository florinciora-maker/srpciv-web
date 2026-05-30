import React, { useState, useEffect } from 'react';
import { Card, CardContent } from "../components/ui/card";
import { AlertCircle, CalendarDays, ChevronDown, BellRing } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../components/ui/accordion";
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

export default function Noutati() {
  const [newsList, setNewsList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const response = await axios.get(`${API}/noutati`);
        setNewsList(response.data);
      } catch (error) {
        console.error("Eroare la preluarea noutăților:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchNews();
  }, []);

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center gap-3 border-b pb-4">
        <BellRing className="w-8 h-8 text-amber-500" />
        <h1 className="text-3xl font-bold text-slate-800">Noutăți și Informații</h1>
      </div>

      <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 flex gap-3 text-slate-700 text-sm mb-6">
        <AlertCircle className="w-5 h-5 flex-shrink-0 text-blue-600 mt-0.5" />
        <p>Această pagină conține principalele noutăți și informații de interes public care intervin în organizarea și activitatea serviciului nostru. Cei interesați pot consulta această secțiune pentru actualizări oficiale și modificări legislative sau procedurale.</p>
      </div>

      {isLoading ? (
        <div className="text-center py-10 text-slate-500">Se încarcă noutățile...</div>
      ) : newsList.length === 0 ? (
        <div className="text-center py-10 text-slate-500">Momentan nu există noutăți publicate.</div>
      ) : (
        <Accordion type="single" collapsible className="w-full space-y-4">
          {newsList.map((item) => (
            <AccordionItem key={item.id} value={item.id} className="bg-white border rounded-lg shadow-sm px-2">
              <AccordionTrigger className="hover:no-underline px-4 py-4 group">
                <div className="flex flex-col md:flex-row md:items-center gap-2 text-left w-full pr-4">
                  <div className="bg-amber-100 text-amber-800 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 w-fit">
                    <CalendarDays className="w-3 h-3" />
                    {new Date(item.date).toLocaleDateString('ro-RO')}
                  </div>
                  <h3 className="font-semibold text-lg text-blue-900 group-hover:text-blue-600 transition-colors">
                    {item.title}
                  </h3>
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-4 pb-4 pt-2 border-t border-slate-100">
                <div className="prose prose-sm md:prose-base max-w-none text-slate-700 whitespace-pre-wrap mt-4">
                  <p className="font-medium text-slate-800 mb-4">{item.summary}</p>
                  {item.content}
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      )}
    </div>
  );
}
