import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Button } from "../components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { CheckCircle2, Calendar as CalendarIcon, Loader2 } from 'lucide-react';
import { toast } from "sonner";
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

export default function Rezervari() {
  const [searchParams] = useSearchParams();
  const queryService = searchParams.get('service');
  
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    serviceType: "",
    firstName: "",
    lastName: "",
    cnp: "",
    email: "",
    date: ""
  });

  // Dacă parametrul din URL se schimbă, completăm formularul automat
  useEffect(() => {
    if (queryService && queryService !== formData.serviceType) {
      setFormData(prev => ({ ...prev, serviceType: queryService }));
    }
  }, [queryService]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (value) => {
    setFormData(prev => ({ ...prev, serviceType: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      await axios.post(`${API}/rezervari`, formData);
      setIsSubmitted(true);
      toast.success("Programare realizată cu succes!", {
        description: `V-ați programat pentru ${formData.date}. Vă așteptăm la ghișeu.`,
      });
    } catch (error) {
      console.error("Eroare la salvarea rezervării:", error);
      toast.error("A apărut o eroare", {
        description: "Nu am putut procesa programarea. Vă rugăm să încercați din nou.",
      });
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
          Vă mulțumim, {formData.firstName}! Programarea dvs. pentru <span className="font-semibold text-slate-800">{formData.serviceType}</span> în data de <span className="font-semibold text-slate-800">{formData.date}</span> a fost înregistrată cu succes în baza noastră de date.
        </p>
        <div className="bg-slate-50 p-6 rounded-lg border border-slate-200 w-full max-w-md mt-6">
          <p className="text-sm text-slate-500 mb-2">Detalii rezervare:</p>
          <ul className="space-y-2 text-sm text-slate-700">
            <li><strong>Nume:</strong> {formData.lastName} {formData.firstName}</li>
            <li><strong>CNP:</strong> {formData.cnp}</li>
            <li><strong>Email:</strong> {formData.email}</li>
          </ul>
        </div>
        <Button onClick={() => {
          setIsSubmitted(false);
          setFormData({
            serviceType: queryService || "",
            firstName: "",
            lastName: "",
            cnp: "",
            email: "",
            date: ""
          });
        }} variant="outline" className="mt-8">
          Efectuează o nouă programare
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h1 className="text-3xl font-bold text-slate-800 border-b pb-4">Rezervare on line servicii</h1>
      
      <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded-r-lg text-sm text-blue-900 shadow-sm">
        <p className="mb-2"><strong>Atenție:</strong> După efectuarea rezervării, aplicația nu va mai permite o altă rezervare decât după expirarea acesteia.</p>
        <p>Solicitanții se vor prezenta la ghișeul pentru care s-a efectuat rezervarea la ora și data solicitată, având asupra lor dosarul complet cu documente, cartea de identitate și rezervarea listată.</p>
      </div>

      <Card className="shadow-md border-slate-200 mt-8">
        <CardHeader className="bg-slate-50/50 border-b border-slate-100">
          <CardTitle className="text-xl text-slate-800">Formular de programare</CardTitle>
          <CardDescription>Completați datele de mai jos pentru a rezerva un loc la ghișeu.</CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            
            <div className="space-y-2">
              <Label htmlFor="serviceType" className="text-slate-700">Tipul serviciului solicitat *</Label>
              <Select onValueChange={handleSelectChange} required value={formData.serviceType}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Selectați serviciul" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Comandă plăcuțe numere">Comandă plăcuțe numere</SelectItem>
                  <SelectItem value="Programare la proba practică">Programare la proba practică</SelectItem>
                  <SelectItem value="Înmatriculare / Transcriere auto">Înmatriculare / Transcriere auto</SelectItem>
                  <SelectItem value="Preschimbare permis conducere">Preschimbare permis conducere</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="lastName" className="text-slate-700">Nume *</Label>
                <Input 
                  id="lastName" 
                  name="lastName" 
                  placeholder="ex: Popescu" 
                  required 
                  value={formData.lastName}
                  onChange={handleInputChange}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="firstName" className="text-slate-700">Prenume *</Label>
                <Input 
                  id="firstName" 
                  name="firstName" 
                  placeholder="ex: Ion" 
                  required 
                  value={formData.firstName}
                  onChange={handleInputChange}
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="cnp" className="text-slate-700">CNP / CUI *</Label>
                <Input 
                  id="cnp" 
                  name="cnp" 
                  placeholder="Introduceți CNP-ul" 
                  required 
                  maxLength={13}
                  value={formData.cnp}
                  onChange={handleInputChange}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email" className="text-slate-700">Adresă de Email *</Label>
                <Input 
                  id="email" 
                  name="email" 
                  type="email" 
                  placeholder="nume@exemplu.ro" 
                  required 
                  value={formData.email}
                  onChange={handleInputChange}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="date" className="text-slate-700">Data dorită *</Label>
              <div className="relative">
                <Input 
                  id="date" 
                  name="date" 
                  type="date" 
                  required 
                  min={new Date().toISOString().split("T")[0]}
                  className="pl-10"
                  value={formData.date}
                  onChange={handleInputChange}
                />
                <CalendarIcon className="w-5 h-5 absolute left-3 top-2.5 text-slate-400" />
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex justify-end">
              <Button type="submit" disabled={isLoading} className="bg-blue-600 hover:bg-blue-700 text-white min-w-[200px] h-11 text-base">
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Se procesează...
                  </>
                ) : (
                  "Finalizează Programarea"
                )}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
