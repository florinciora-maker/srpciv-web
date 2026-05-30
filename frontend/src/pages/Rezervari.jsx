import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Button } from "../components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Calendar } from "../components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "../components/ui/popover";
import { CheckCircle2, Calendar as CalendarIcon, Loader2, Clock, AlertTriangle, FileText, Settings, ShieldAlert } from 'lucide-react';
import { toast } from "sonner";
import axios from 'axios';
import { format, isWeekend, isBefore, startOfDay, isSameDay, lastDayOfMonth, subDays, getDay } from 'date-fns';
import { ro } from 'date-fns/locale';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const serviceDurations = {
  "Comandă plăcuțe numere": 3,
  "Programare proba teoretică (reducere suspendare)": 5,
  "Programare la proba practică": 5,
  "Înmatriculare / Transcriere auto": 10,
  "Preschimbare permis conducere": 5,
};

const holidays2026 = [
  new Date(2026, 0, 1), new Date(2026, 0, 2),
  new Date(2026, 0, 6), new Date(2026, 0, 7),
  new Date(2026, 0, 24),
  new Date(2026, 3, 10), new Date(2026, 3, 13),
  new Date(2026, 4, 1),
  new Date(2026, 5, 1),
  new Date(2026, 5, 21), new Date(2026, 5, 22),
  new Date(2026, 7, 15),
  new Date(2026, 10, 30),
  new Date(2026, 11, 1),
  new Date(2026, 11, 25), new Date(2026, 11, 26)
];

export default function Rezervari() {
  const [searchParams] = useSearchParams();
  const queryService = searchParams.get('service');
  
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  const [serviceType, setServiceType] = useState("");
  const [lastName, setLastName] = useState("");
  const [firstName, setFirstName] = useState("");
  const [cnp, setCnp] = useState("");
  const [email, setEmail] = useState("");
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState("");
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);

  useEffect(() => {
    if (queryService && queryService !== serviceType) {
      setServiceType(queryService);
    }
  }, [queryService]);

  useEffect(() => {
    setSelectedTime("");
  }, [selectedDate, serviceType]);

  const isHoliday = (date) => holidays2026.some(h => isSameDay(date, h));
  
  const isLastFriday = (date) => {
    const endOfMonth = lastDayOfMonth(date);
    let lastFriday = endOfMonth;
    while (getDay(lastFriday) !== 5) {
      lastFriday = subDays(lastFriday, 1);
    }
    return isSameDay(date, lastFriday);
  };

  const isDateDisabled = (date) => {
    return isWeekend(date) || 
           isBefore(date, startOfDay(new Date())) || 
           isHoliday(date) || 
           isLastFriday(date);
  };

  const availableSlots = useMemo(() => {
    if (!selectedDate || !serviceType) return [];
    
    const duration = serviceDurations[serviceType];
    const isFriday = getDay(selectedDate) === 5;
    const slots = [];
    
    let current = 8 * 60 + 30; // 510
    let endMorning = 12 * 60; // 720
    while (current + duration <= endMorning) {
      slots.push(`${String(Math.floor(current/60)).padStart(2, '0')}:${String(current%60).padStart(2, '0')}`);
      current += duration;
    }
    
    current = 12 * 60 + 30; // 750
    let endAfternoon = isFriday ? 13 * 60 + 30 : 15 * 60 + 30;
    while (current + duration <= endAfternoon) {
      slots.push(`${String(Math.floor(current/60)).padStart(2, '0')}:${String(current%60).padStart(2, '0')}`);
      current += duration;
    }
    
    return slots;
  }, [selectedDate, serviceType]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedDate || !selectedTime) {
      toast.error("Date incomplete", { description: "Vă rugăm să alegeți data și ora." });
      return;
    }
    
    setIsLoading(true);
    const dateStr = format(selectedDate, 'yyyy-MM-dd');
    
    const formData = {
      serviceType,
      lastName,
      firstName,
      cnp,
      email,
      date: dateStr,
      time: selectedTime
    };
    
    try {
      await axios.post(`${API}/rezervari`, formData);
      setIsSubmitted(true);
      toast.success("Programare realizată cu succes!", {
        description: `V-ați programat pe ${format(selectedDate, 'dd.MM.yyyy')} la ora ${selectedTime}.`,
      });
    } catch (error) {
      toast.error("A apărut o eroare", { description: "Nu am putut procesa programarea. Încercați din nou." });
    } finally {
      setIsLoading(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="space-y-6 animate-in zoom-in-95 duration-500 flex flex-col items-center justify-center py-12">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-4">
          <CheckCircle2 className="w-10 h-10 text-green-600" />
        </div>
        <h2 className="text-2xl font-bold text-slate-800 text-center">Programare Confirmată</h2>
        <p className="text-slate-600 text-center max-w-md">
          Vă mulțumim, {firstName}! Programarea dvs. a fost înregistrată cu succes în baza noastră de date.
        </p>
        <div className="bg-slate-50 p-6 rounded-lg border border-slate-200 w-full max-w-md mt-6 shadow-sm">
          <p className="text-sm text-slate-500 mb-4 border-b pb-2">Detalii rezervare:</p>
          <ul className="space-y-3 text-sm text-slate-700">
            <li className="flex justify-between">
              <span className="text-slate-500">Serviciu:</span>
              <span className="font-semibold text-right max-w-[200px]">{serviceType}</span>
            </li>
            <li className="flex justify-between">
              <span className="text-slate-500">Nume complet:</span>
              <span className="font-semibold">{lastName} {firstName}</span>
            </li>
            <li className="flex justify-between">
              <span className="text-slate-500">CNP:</span>
              <span className="font-semibold">{cnp}</span>
            </li>
            <li className="flex justify-between">
              <span className="text-slate-500">Data și Ora:</span>
              <span className="font-semibold text-blue-700">{format(selectedDate, 'dd.MM.yyyy')} - {selectedTime}</span>
            </li>
          </ul>
        </div>
        <Button onClick={() => {
          setIsSubmitted(false);
          setServiceType(queryService || "");
          setLastName("");
          setFirstName("");
          setCnp("");
          setEmail("");
          setSelectedDate(null);
          setSelectedTime("");
        }} variant="outline" className="mt-8">
          Efectuează o nouă programare
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h1 className="text-3xl font-bold text-slate-800 border-b pb-4">Rezervare on line servicii</h1>
      
      <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded-r-lg text-sm text-blue-900 shadow-sm flex flex-col gap-2 items-start">
        <p><strong>Atenție:</strong> Sistemul calculează automat durata alocată pentru fiecare tip de serviciu (între 3 și 10 minute). Programul de rezervări on-line exclude sărbătorile legale și ultima zi de vineri din lună (rezervată pregătirii profesionale).</p>
        <p>La ghișeu, vă rugăm să vă prezentați exact la ora selectată, având asupra dumneavoastră actul de identitate și dosarul complet cu documente.</p>
      </div>

      <Card className="shadow-md border-slate-200 mt-8">
        <CardHeader className="bg-slate-50/50 border-b border-slate-100">
          <CardTitle className="text-xl text-slate-800">Formular de programare</CardTitle>
          <CardDescription>Completați datele pentru a vizualiza și rezerva intervalele de timp disponibile.</CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <form onSubmit={handleSubmit} className="space-y-8">
            
            {/* Secțiunea 1: Serviciul și Datele Personale */}
            <div className="space-y-6">
              <h3 className="text-lg font-medium text-slate-800 border-b pb-2">1. Detalii solicitant și serviciu</h3>
              <div className="space-y-2">
                <Label htmlFor="serviceType" className="text-slate-700">Tipul serviciului solicitat *</Label>
                <Select onValueChange={setServiceType} required value={serviceType}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Selectați serviciul" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Comandă plăcuțe numere">Comandă plăcuțe numere (3 min)</SelectItem>
                    <SelectItem value="Programare la proba practică">Programare la proba practică (5 min)</SelectItem>
                    <SelectItem value="Programare proba teoretică (reducere suspendare)">Programare proba teoretică - reducere suspendare (5 min)</SelectItem>
                    {/* Funcționalități ascunse temporar, gata de activare pe viitor:
                    <SelectItem value="Înmatriculare / Transcriere auto">Înmatriculare / Transcriere auto (10 min)</SelectItem>
                    <SelectItem value="Preschimbare permis conducere">Preschimbare permis conducere (5 min)</SelectItem>
                    */}
                  </SelectContent>
                </Select>
              </div>

              {/* Panou Informativ Special pentru Comanda Placute Numere */}
              {serviceType === "Comandă plăcuțe numere" && (
                <div className="bg-slate-50 border border-slate-200 rounded-xl overflow-hidden mt-4 animate-in fade-in zoom-in-95 duration-300">
                  <div className="bg-emerald-600 text-white font-bold px-4 py-2 flex items-center gap-2 uppercase tracking-wide text-xs">
                    <ShieldAlert className="w-4 h-4" />
                    Informații Importante: Emitere plăcuțe de înmatriculare
                  </div>
                  <div className="p-5 text-sm text-slate-700 space-y-4">
                    <p className="font-medium text-slate-900 border-b border-slate-200 pb-2">
                      Da, există posibilitatea comandării și confecționării unor plăcuțe noi cu același număr de înmatriculare. Emiterea acestora se face <strong>exclusiv</strong> prin intermediul serviciului nostru.
                    </p>
                    
                    <div className="bg-red-50 text-red-800 p-3 rounded-lg border border-red-200 flex gap-3 text-xs sm:text-sm">
                      <AlertTriangle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                      <p><strong>Atenție!</strong> Este <strong>strict interzisă și ilegală</strong> apelarea la firme private care realizează plăcuțe "decorative", deoarece acestea nu dețin elementele de siguranță oficiale (stema României și marcajul de conformitate).</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6 mt-4">
                      <div>
                        <h4 className="font-bold text-blue-800 flex items-center gap-1.5 mb-2"><FileText className="w-4 h-4"/> Acte necesare la ghișeu</h4>
                        <ul className="space-y-1.5 list-disc list-inside marker:text-blue-500 text-xs sm:text-sm">
                          <li><strong>Actul de identitate</strong> al proprietarului (în original).</li>
                          <li><strong>Certificatul de înmatriculare</strong> (talonul, în original).</li>
                          <li><strong>Cartea de Identitate a Vehiculului</strong> (CIV) (în original).</li>
                          <li><strong>Dovada plății</strong> contravalorii plăcuțelor (dacă s-a plătit online).</li>
                          <li><strong>Plăcuțele vechi</strong> (dacă motivul schimbării este deteriorarea, ele se predau obligatoriu la ghișeu pentru a fi distruse).</li>
                        </ul>
                        <div className="mt-2 bg-blue-50 p-2 rounded border border-blue-100 text-xs font-medium text-blue-900">
                          <strong>NOUTATE:</strong> Cererea combinată cu declarația (pentru furt/pierdere/deteriorare) <strong>este emisă direct de sistemul nostru informatic</strong> și o veți semna direct la ghișeu la depunerea documentelor!
                        </div>
                      </div>
                      
                      <div className="space-y-4">
                        <div>
                          <h4 className="font-bold text-emerald-700 flex items-center gap-1.5 mb-2"><FileText className="w-4 h-4"/> Costul noilor plăcuțe</h4>
                          <p className="text-xs sm:text-sm mb-2">Taxa se achită pe loc la ghișeu sau online (ex: pe Ghișeul.ro):</p>
                          <ul className="space-y-1.5 list-none p-0 text-xs sm:text-sm">
                            <li className="flex justify-between border-b border-slate-100 pb-1"><span>Plăcuță Tip A (dreptunghiulară autoturism):</span> <strong>26 lei / buc</strong></li>
                            <li className="flex justify-between border-b border-slate-100 pb-1"><span>Set complet Tip A (2 bucăți):</span> <strong>52 lei / set</strong></li>
                            <li className="flex justify-between border-b border-slate-100 pb-1"><span>Plăcuță Tip B (pătrată - ex. SUV-uri spate):</span> <strong>27 lei / buc</strong></li>
                            <li className="flex justify-between border-b border-slate-100 pb-1"><span>Plăcuță Tip C (motociclete):</span> <strong>22 lei / buc</strong></li>
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-bold text-blue-800 flex items-center gap-1.5 mb-1"><Clock className="w-4 h-4"/> Timpul de eliberare</h4>
                          <p className="text-xs sm:text-sm">De regulă, noile numere sunt gata extrem de repede, adesea <strong>în aceeași zi</strong> (în câteva ore de la depunerea actelor, în funcție de volumul de lucru).</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Panou Informativ Special pentru Reducere Suspendare */}
              {serviceType === "Programare proba teoretică (reducere suspendare)" && (
                <div className="bg-slate-50 border border-slate-200 rounded-xl overflow-hidden mt-4 animate-in fade-in zoom-in-95 duration-300">
                  <div className="bg-amber-500 text-amber-950 font-bold px-4 py-2 flex items-center gap-2 uppercase tracking-wide text-xs">
                    <Settings className="w-4 h-4" />
                    Notă: Această funcționalitate urmează a fi implementată în perioada următoare
                  </div>
                  <div className="p-5 text-sm text-slate-700 space-y-4">
                    <p className="font-medium text-slate-900 border-b border-slate-200 pb-2">
                      Reducerea perioadei de suspendare a permisului de conducere necesită promovarea unui test grilă format din 15 întrebări, unde trebuie să răspundeți corect la cel puțin 13 dintre ele.
                    </p>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-bold text-blue-800 flex items-center gap-1.5 mb-2"><FileText className="w-4 h-4"/> Reguli și Baza Legală (Art. 106, OUG 195/2002)</h4>
                        <ul className="space-y-1.5 list-disc list-inside marker:text-blue-500 text-xs sm:text-sm">
                          <li><strong>Termenul de 20 de zile:</strong> Examenul trebuie promovat până în a 20-a zi (inclusiv) a perioadei efective de suspendare (după expirarea dovezii, dacă există).</li>
                          <li><strong>Încercări multiple:</strong> În intervalul celor 20 de zile, testul poate fi repetat de mai multe ori.</li>
                          <li><strong>Nerespectare:</strong> Depășirea celor 20 de zile anulează dreptul la reducerea pedepsei.</li>
                          <li><strong>Reguli test:</strong> Minim 13 din 15. Timp: 20 min. Suspendarea se va reduce la 30 de zile.</li>
                        </ul>
                      </div>
                      
                      <div>
                        <h4 className="font-bold text-red-700 flex items-center gap-1.5 mb-2"><ShieldAlert className="w-4 h-4"/> Cine NU poate beneficia</h4>
                        <ul className="space-y-1.5 list-disc list-inside marker:text-red-400 text-xs sm:text-sm">
                          <li>Ați cumulat din nou 15 puncte penalizare în ultimele 12 luni.</li>
                          <li>Accident rutier cu pagube condus sub influența alcoolului.</li>
                          <li>Viteza regulamentară depășită cu &gt;70 km/h.</li>
                          <li>Nu ați predat permisul în termen de 5 zile de la procesul-verbal.</li>
                        </ul>
                      </div>
                    </div>

                    <div className="bg-blue-50 p-4 rounded-lg border border-blue-100 mt-4 text-xs sm:text-sm">
                      <h4 className="font-bold text-blue-900 mb-2">Procedura actuală (Până la implementarea programării online):</h4>
                      <p className="mb-0"><strong>Atenție:</strong> Până când sistemul nostru de rezervare online pentru acest serviciu va fi complet activat, <strong>vă recomandăm să depuneți cererea și să vă programați pentru test direct la sediul Serviciului Poliției Rutiere</strong> din județul dumneavoastră, cât mai repede în intervalul celor 20 de zile.</p>
                    </div>
                  </div>
                </div>
              )}

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="lastName" className="text-slate-700">Nume *</Label>
                  <Input id="lastName" placeholder="ex: Popescu" required value={lastName} onChange={(e) => setLastName(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="firstName" className="text-slate-700">Prenume *</Label>
                  <Input id="firstName" placeholder="ex: Ion" required value={firstName} onChange={(e) => setFirstName(e.target.value)} />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="cnp" className="text-slate-700">CNP / CUI *</Label>
                  <Input id="cnp" placeholder="Introduceți CNP-ul" required maxLength={13} value={cnp} onChange={(e) => setCnp(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-slate-700">Adresă de E-mail *</Label>
                  <Input id="email" type="email" placeholder="nume@exemplu.ro" required value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
              </div>
            </div>

            {/* Secțiunea 2: Data și Ora */}
            <div className="space-y-6 pt-4 border-t border-slate-100">
              <h3 className="text-lg font-medium text-slate-800 border-b pb-2">2. Alegerea datei și a intervalului orar</h3>
              
              <div className="grid md:grid-cols-2 gap-8 items-start">
                <div className="space-y-3">
                  <Label className="text-slate-700">Data dorită *</Label>
                  <Popover open={isCalendarOpen} onOpenChange={setIsCalendarOpen}>
                    <PopoverTrigger asChild>
                      <Button variant={"outline"} className={`w-full justify-start text-left font-normal ${!selectedDate && "text-muted-foreground"}`}>
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {selectedDate ? format(selectedDate, "PPP", { locale: ro }) : <span>Alegeți o zi lucrătoare</span>}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar mode="single" selected={selectedDate} onSelect={(date) => { setSelectedDate(date); setIsCalendarOpen(false); }} disabled={isDateDisabled} initialFocus locale={ro} />
                    </PopoverContent>
                  </Popover>
                  {!serviceType && <p className="text-sm text-slate-500 italic">Selectați un serviciu pentru a vedea disponibilitatea.</p>}
                  {selectedDate && <p className="text-sm text-slate-500">Ați selectat data: <span className="font-semibold">{format(selectedDate, "dd MMMM yyyy", { locale: ro })}</span></p>}
                </div>

                <div className="space-y-3">
                  <Label className="text-slate-700">Ora dorită *</Label>
                  <div className="bg-slate-50 border rounded-lg p-4 h-64 overflow-y-auto">
                    {!selectedDate ? (
                      <div className="h-full flex flex-col items-center justify-center text-slate-400">
                        <Clock className="w-8 h-8 mb-2 opacity-50" />
                        <p className="text-sm text-center">Vă rugăm să selectați mai întâi data.</p>
                      </div>
                    ) : availableSlots.length === 0 ? (
                      <div className="h-full flex flex-col items-center justify-center text-red-400">
                        <p className="text-sm text-center">Nu există locuri disponibile pentru data selectată.</p>
                      </div>
                    ) : (
                      <div className="grid grid-cols-4 gap-2">
                        {availableSlots.map(time => (
                          <button
                            key={time}
                            type="button"
                            onClick={() => setSelectedTime(time)}
                            className={`py-2 px-1 text-sm font-medium rounded-md border transition-colors ${
                              selectedTime === time ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-slate-700 border-slate-200 hover:border-blue-400 hover:bg-blue-50'
                            }`}
                          >
                            {time}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                  {selectedTime && <p className="text-sm text-blue-700 font-medium">Interval rezervat: {selectedTime}</p>}
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-200 flex justify-end">
              <Button type="submit" disabled={isLoading || !selectedDate || !selectedTime} className="bg-blue-600 hover:bg-blue-700 text-white min-w-[200px] h-12 text-base shadow-md">
                {isLoading ? <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Se procesează...</> : "Finalizează Programarea"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
