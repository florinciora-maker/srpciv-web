import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";
import { Download, ShieldCheck, Lock, Search } from 'lucide-react';
import axios from 'axios';
import { format } from 'date-fns';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

export default function Admin() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [reservations, setReservations] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    // Autentificare simplificată pentru MVP (pentru un sistem real se va folosi JWT/OAuth)
    if (email === 'administrator@srpcivgorj.ro' && password === 'admin') {
      setIsAuthenticated(true);
      fetchReservations();
    } else {
      alert("Credențiale incorecte!");
    }
  };

  const fetchReservations = async () => {
    try {
      const response = await axios.get(`${API}/rezervari`);
      setReservations(response.data);
    } catch (error) {
      console.error("Eroare la preluarea rezervărilor:", error);
    }
  };

  const handleDownloadCSV = () => {
    // Apelăm endpoint-ul de export creat pe backend
    window.open(`${API}/admin/rezervari/export`, '_blank');
  };

  const filteredReservations = reservations.filter(r => 
    r.serviceType.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.cnp.includes(searchTerm)
  );

  if (!isAuthenticated) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center animate-in fade-in duration-500">
        <Card className="w-full max-w-md shadow-lg border-slate-200">
          <CardHeader className="bg-slate-900 text-white rounded-t-lg text-center pb-6">
            <div className="mx-auto bg-slate-800 p-3 rounded-full w-fit mb-4">
              <Lock className="w-8 h-8 text-slate-300" />
            </div>
            <CardTitle className="text-2xl">Autentificare Administrator</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">E-mail administrator</label>
                <Input 
                  type="email" 
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)} 
                  placeholder="administrator@srpcivgorj.ro" 
                  required 
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Parolă</label>
                <Input 
                  type="password" 
                  value={password} 
                  onChange={(e) => setPassword(e.target.value)} 
                  placeholder="Introdu parola (admin)" 
                  required 
                />
              </div>
              <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white mt-4">
                Intră în Panou
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b pb-4">
        <div className="flex items-center gap-3">
          <ShieldCheck className="w-8 h-8 text-green-600" />
          <h1 className="text-3xl font-bold text-slate-800">Panou Administrator</h1>
        </div>
        <Button onClick={handleDownloadCSV} className="bg-emerald-600 hover:bg-emerald-700 text-white flex items-center gap-2">
          <Download className="w-4 h-4" />
          Descarcă Raport Programări (CSV)
        </Button>
      </div>

      <Card className="shadow-sm border-slate-200">
        <CardHeader className="bg-slate-50 border-b border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4">
          <CardTitle className="text-lg text-slate-800">Situație Programări On-line</CardTitle>
          <div className="relative w-full md:w-72">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-400" />
            <Input 
              placeholder="Caută după nume, serviciu sau CNP..." 
              className="pl-9"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader className="bg-slate-100">
                <TableRow>
                  <TableHead className="font-bold text-slate-700">Data / Ora</TableHead>
                  <TableHead className="font-bold text-slate-700">Tip Serviciu</TableHead>
                  <TableHead className="font-bold text-slate-700">Nume Solicitant</TableHead>
                  <TableHead className="font-bold text-slate-700">CNP</TableHead>
                  <TableHead className="font-bold text-slate-700">E-mail</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredReservations.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center py-8 text-slate-500">
                      Nu au fost găsite programări.
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredReservations.map((res) => (
                    <TableRow key={res.id} className="hover:bg-blue-50/50 transition-colors">
                      <TableCell className="font-medium text-blue-700">
                        {res.date} <br/>
                        <span className="text-xs bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full">{res.time}</span>
                      </TableCell>
                      <TableCell className="text-slate-700 font-medium">{res.serviceType}</TableCell>
                      <TableCell>
                        {res.lastName} {res.firstName}
                      </TableCell>
                      <TableCell className="text-slate-600 font-mono text-sm">{res.cnp}</TableCell>
                      <TableCell className="text-slate-600">{res.email}</TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
