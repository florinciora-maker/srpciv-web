import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Textarea } from "../components/ui/textarea";
import { Download, ShieldCheck, Lock, Search, FilterX, Loader2, PlusCircle, Trash2 } from 'lucide-react';
import axios from 'axios';
import { toast } from "sonner";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const serviceOptions = [
  "Toate serviciile",
  "Comandă plăcuțe numere",
  "Programare la proba practică",
  "Programare proba teoretică (reducere suspendare)",
  "Înmatriculare / Transcriere auto",
  "Preschimbare permis conducere"
];

export default function Admin() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const [reservations, setReservations] = useState([]);
  const [news, setNews] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  
  const [filterDate, setFilterDate] = useState('');
  const [filterService, setFilterService] = useState('Toate serviciile');
  const [isLoading, setIsLoading] = useState(false);

  const [newsTitle, setNewsTitle] = useState('');
  const [newsDate, setNewsDate] = useState('');
  const [newsSummary, setNewsSummary] = useState('');
  const [newsContent, setNewsContent] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if (email === 'administrator@srpcivgorj.ro' && password === 'admin') {
      setIsAuthenticated(true);
      fetchReservations();
      fetchNews();
    } else {
      toast.error("Credențiale incorecte!");
    }
  };

  const fetchReservations = async () => {
    setIsLoading(true);
    try {
      let url = `${API}/rezervari?`;
      if (filterDate) url += `date=${filterDate}&`;
      if (filterService !== 'Toate serviciile') url += `service=${encodeURIComponent(filterService)}`;
      
      const response = await axios.get(url);
      setReservations(response.data);
    } catch (error) {
      toast.error("Eroare la preluarea rezervărilor.");
    } finally {
      setIsLoading(false);
    }
  };

  const fetchNews = async () => {
    try {
      const response = await axios.get(`${API}/noutati`);
      setNews(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchReservations();
    }
  }, [filterDate, filterService]);

  const handleDownloadCSV = () => {
    let url = `${API}/admin/rezervari/export?`;
    if (filterDate) url += `date=${filterDate}&`;
    if (filterService !== 'Toate serviciile') url += `service=${encodeURIComponent(filterService)}`;
    window.open(url, '_blank');
  };

  const resetFilters = () => {
    setFilterDate('');
    setFilterService('Toate serviciile');
    setSearchTerm('');
  };

  const handleAddNews = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API}/noutati`, {
        title: newsTitle,
        date: newsDate,
        summary: newsSummary,
        content: newsContent
      });
      toast.success("Articolul a fost publicat!");
      setNewsTitle(''); setNewsDate(''); setNewsSummary(''); setNewsContent('');
      fetchNews();
    } catch (error) {
      toast.error("Eroare la adăugarea articolului.");
    }
  };

  const handleDeleteNews = async (id) => {
    if(window.confirm("Sigur doriți să ștergeți acest articol?")) {
      try {
        await axios.delete(`${API}/noutati/${id}`);
        toast.success("Articol șters!");
        fetchNews();
      } catch (error) {
        toast.error("Eroare la ștergerea articolului.");
      }
    }
  };

  const filteredReservations = reservations.filter(r => 
    r.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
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
                <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Parolă</label>
                <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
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
      </div>

      <Tabs defaultValue="rezervari" className="w-full">
        <TabsList className="mb-6 bg-slate-100 p-1">
          <TabsTrigger value="rezervari" className="px-6 data-[state=active]:bg-white data-[state=active]:text-blue-700 data-[state=active]:shadow-sm font-medium">Gestionare Programări</TabsTrigger>
          <TabsTrigger value="noutati" className="px-6 data-[state=active]:bg-white data-[state=active]:text-blue-700 data-[state=active]:shadow-sm font-medium">Postare Noutăți</TabsTrigger>
        </TabsList>

        <TabsContent value="rezervari" className="space-y-6">
          <Card className="bg-slate-50 border-slate-200">
            <CardContent className="p-4 grid md:grid-cols-4 gap-4 items-end">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-600 uppercase">Filtrează după Dată programare</label>
                <Input type="date" value={filterDate} onChange={(e) => setFilterDate(e.target.value)} className="bg-white" />
              </div>
              <div className="space-y-1 md:col-span-2">
                <label className="text-xs font-semibold text-slate-600 uppercase">Filtrează după Tipul Serviciului</label>
                <Select value={filterService} onValueChange={setFilterService}>
                  <SelectTrigger className="bg-white"><SelectValue placeholder="Toate serviciile" /></SelectTrigger>
                  <SelectContent>
                    {serviceOptions.map(opt => <SelectItem key={opt} value={opt}>{opt}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center">
                <Button onClick={resetFilters} variant="outline" className="w-full flex items-center gap-2 text-slate-600">
                  <FilterX className="w-4 h-4" /> Resetează
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-sm border-slate-200">
            <CardHeader className="bg-slate-50 border-b border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4">
              <CardTitle className="text-lg text-slate-800">Rezultate ({filteredReservations.length})</CardTitle>
              <div className="flex gap-3 w-full md:w-auto">
                <div className="relative flex-1 md:w-64">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-400" />
                  <Input placeholder="Caută (nume/cnp)..." className="pl-9 bg-white" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
                </div>
                <Button onClick={handleDownloadCSV} className="bg-emerald-600 hover:bg-emerald-700 text-white shrink-0">
                  <Download className="w-4 h-4 md:mr-2" />
                  <span className="hidden md:inline">Descarcă Excel (.xlsx)</span>
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                {isLoading ? (
                  <div className="flex justify-center items-center py-12 text-blue-600"><Loader2 className="w-8 h-8 animate-spin" /></div>
                ) : (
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
                        <TableRow><TableCell colSpan={5} className="text-center py-8 text-slate-500">Nu au fost găsite programări.</TableCell></TableRow>
                      ) : (
                        filteredReservations.map((res) => (
                          <TableRow key={res.id} className="hover:bg-blue-50/50">
                            <TableCell className="font-medium text-blue-700">
                              {res.date} <br/>
                              <span className="text-xs bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full">{res.time}</span>
                            </TableCell>
                            <TableCell className="text-slate-700 font-medium">{res.serviceType}</TableCell>
                            <TableCell>{res.lastName} {res.firstName}</TableCell>
                            <TableCell className="text-slate-600 font-mono text-sm">{res.cnp}</TableCell>
                            <TableCell className="text-slate-600">{res.email}</TableCell>
                          </TableRow>
                        ))
                      )}
                    </TableBody>
                  </Table>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="noutati" className="space-y-6">
          <div className="grid md:grid-cols-3 gap-6">
            
            <Card className="md:col-span-1 shadow-sm border-slate-200 h-fit">
              <CardHeader className="bg-slate-50 border-b border-slate-100">
                <CardTitle className="text-lg text-slate-800 flex items-center gap-2">
                  <PlusCircle className="w-5 h-5 text-blue-600" />
                  Adaugă Articol Nou
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <form onSubmit={handleAddNews} className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Titlu Articol *</label>
                    <Input value={newsTitle} onChange={e => setNewsTitle(e.target.value)} required placeholder="Ex: Informare privind plățile..." />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Data *</label>
                    <Input type="date" value={newsDate} onChange={e => setNewsDate(e.target.value)} required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Rezumat scurt *</label>
                    <Textarea value={newsSummary} onChange={e => setNewsSummary(e.target.value)} required placeholder="Un text de introducere de 1-2 propoziții..." rows={3} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Conținut complet *</label>
                    <Textarea value={newsContent} onChange={e => setNewsContent(e.target.value)} required placeholder="Conținutul integral al anunțului..." rows={8} />
                  </div>
                  <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">Publică Noutatea</Button>
                </form>
              </CardContent>
            </Card>

            <Card className="md:col-span-2 shadow-sm border-slate-200">
              <CardHeader className="bg-slate-50 border-b border-slate-100">
                <CardTitle className="text-lg text-slate-800">Articole Publicate ({news.length})</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="overflow-y-auto max-h-[700px]">
                  <Table>
                    <TableBody>
                      {news.length === 0 ? (
                        <TableRow><TableCell className="text-center py-8 text-slate-500">Niciun articol publicat.</TableCell></TableRow>
                      ) : (
                        news.map((item) => (
                          <TableRow key={item.id}>
                            <TableCell className="align-top py-4">
                              <div className="font-semibold text-blue-800 mb-1">{item.title}</div>
                              <div className="text-xs font-bold text-slate-400 mb-2">{item.date}</div>
                              <div className="text-sm text-slate-600 line-clamp-2">{item.summary}</div>
                            </TableCell>
                            <TableCell className="align-middle text-right">
                              <Button variant="ghost" size="icon" onClick={() => handleDeleteNews(item.id)} className="text-red-500 hover:bg-red-50 hover:text-red-600">
                                <Trash2 className="w-5 h-5" />
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))
                      )}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>

          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
