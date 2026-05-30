import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { ChevronRight, Menu, Home as HomeIcon, FileText, Car, CalendarCheck, Phone, Clock, BellRing } from 'lucide-react';

const TopNavLinks = [
  { path: '/', label: 'Acasă', icon: HomeIcon },
  { path: '/permise', label: 'Permise de conducere', icon: FileText },
  { path: '/examinari', label: 'Examinări', icon: FileText },
  { path: '/inmatriculari', label: 'Înmatriculări', icon: Car },
  { path: '/rezervari', label: 'Rezervări on-line', icon: CalendarCheck },
  { path: '/program', label: 'Program cu publicul', icon: Clock },
  { path: '/noutati', label: 'Noutăți', icon: BellRing },
  { path: '/contact', label: 'Contact', icon: Phone },
];

const defaultSidebar = [
  { label: 'Acasă', path: '/' },
  { label: 'Permise de conducere', path: '/permise' },
  { label: 'Examinări', path: '/examinari' },
  { label: 'Înmatriculări', path: '/inmatriculari' },
  { label: 'Rezervări on-line', path: '/rezervari' },
  { label: 'Program cu publicul', path: '/program' },
  { label: 'Noutăți', path: '/noutati' },
  { label: 'Contact', path: '/contact' },
];

const SidebarMenus = {
  '/': defaultSidebar,
  '/program': defaultSidebar,
  '/contact': defaultSidebar,
  '/noutati': defaultSidebar,
  '/permise': [
    { label: 'Eliberare document prin procură', path: '/permise?modal=procura' },
    { label: 'Examen primul permis', path: '/permise?modal=examen_primul' },
    { label: 'Preschimbare model vechi', path: '/permise?modal=vechi' },
    { label: 'Preschimbare model nou', path: '/permise?modal=nou' },
    { label: 'Actualizare document model U.E.', path: '/permise?modal=ue' },
    { label: 'Preschimbare permis străin', path: '/permise?modal=strain' },
  ],
  '/examinari': [
    { label: 'Examinare pe calculator on-line', path: '/examinari?modal=online' },
    { label: 'Acte necesare', path: '/examinari?modal=acte' },
    { label: 'Săli de examinare', path: '/examinari?modal=sali' },
  ],
  '/inmatriculari': [
    { label: 'Înmatriculări permanente', path: '/inmatriculari?modal=permanente' },
    { label: 'Transcrierea de proprietate', path: '/inmatriculari?modal=transcriere' },
    { label: 'Înmatriculări temporare', path: '/inmatriculari?modal=temporare' },
    { label: 'Înmatriculări provizorii', path: '/inmatriculari?modal=provizorii' },
    { label: 'Înmatriculări pentru probe', path: '/inmatriculari?modal=probe' },
    { label: 'Radieri autovehicule', path: '/inmatriculari?modal=radieri' },
    { label: 'Preschimbări C.I.', path: '/inmatriculari?modal=preschimbari' },
  ],
  '/rezervari': [
    { label: 'Comandă plăcuțe numere', path: '/rezervari?service=Comandă plăcuțe numere' },
    { label: 'Programare la proba practică', path: '/rezervari?service=Programare la proba practică' },
    { label: 'Înmatriculare / Transcriere', path: '/rezervari?service=Înmatriculare / Transcriere auto' },
    { label: 'Preschimbare permis', path: '/rezervari?service=Preschimbare permis conducere' },
  ]
};

const MainLayout = () => {
  const location = useLocation();
  const currentPath = location.pathname;
  const currentSidebarMenu = SidebarMenus[currentPath] || SidebarMenus['/'];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      
      {/* HEADER REPLICAT DUPĂ IMAGINE */}
      <header className="relative text-white shadow-lg overflow-hidden h-[180px] md:h-[220px]">
        
        {/* Baza albastru deschis (gen European) */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a4b9f] via-[#2f6ce6] to-[#1a4b9f]"></div>
        
        {/* Efectul de valuri tricolore (Diagonale spre dreapta) */}
        <div className="absolute top-0 right-0 bottom-0 w-3/4 md:w-1/2 opacity-90"
             style={{
               background: 'linear-gradient(110deg, transparent 10%, rgba(250, 204, 21, 0.7) 40%, rgba(220, 38, 38, 0.8) 70%, rgba(153, 27, 27, 0.9) 100%)',
               filter: 'blur(10px)'
             }}>
        </div>
        <div className="absolute top-0 right-0 bottom-0 w-1/2 opacity-70"
             style={{
               background: 'linear-gradient(110deg, transparent 40%, rgba(220, 38, 38, 1) 60%, rgba(120, 10, 10, 1) 100%)',
               filter: 'blur(20px)'
             }}>
        </div>

        {/* Steaua galbenă mare în stânga jos */}
        <div className="absolute -bottom-10 left-4 md:left-20 w-48 h-48 text-yellow-300 opacity-60 pointer-events-none transform -rotate-12">
          <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/>
          </svg>
        </div>

        {/* Bara neagră orizontală pentru text */}
        <div className="absolute top-1/2 left-0 right-0 -translate-y-1/2 h-16 md:h-20 bg-black/50 border-y border-black/30 backdrop-blur-sm z-10"></div>
        
        {/* Conținutul (Texte și Stemă) */}
        <div className="absolute inset-0 z-20 flex flex-col justify-center max-w-7xl mx-auto px-2 sm:px-6 lg:px-8">
          
          <div className="flex items-center justify-between gap-2 md:gap-4 relative -mt-4">
            
            {/* Stanga: MAI */}
            <div className="text-right flex-1 pt-4">
              <h2 className="text-[10px] sm:text-xs md:text-base lg:text-xl font-bold tracking-widest text-white uppercase drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] leading-tight transform scale-y-125">
                Ministerul Administrației și Internelor
              </h2>
            </div>
            
            {/* Centru: Stema Romaniei (SVG) */}
            <div className="shrink-0 flex flex-col items-center translate-y-3 z-30">
              <div className="p-1.5 bg-blue-800/30 rounded-lg shadow-[0_0_15px_rgba(0,0,0,0.5)] backdrop-blur-sm">
                <img 
                  src="https://customer-assets.emergentagent.com/job_civgor-proto/artifacts/p0zo33qf_Coat_of_arms_of_Romania.svg" 
                  alt="Stema României" 
                  className="h-20 sm:h-24 md:h-32 lg:h-36 w-auto drop-shadow-2xl"
                />
              </div>
            </div>

            {/* Dreapta: Institutia Prefectului */}
            <div className="text-left flex-1 pt-4">
              <h2 className="text-[10px] sm:text-xs md:text-base lg:text-xl font-bold tracking-widest text-white uppercase drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] leading-tight transform scale-y-125">
                Instituția Prefectului - Județul Gorj
              </h2>
            </div>
          </div>

          <div className="absolute bottom-2 left-0 right-0 text-center">
            <h1 className="text-[10px] sm:text-xs md:text-sm lg:text-lg font-bold text-white uppercase tracking-widest drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] transform scale-y-125">
              Serviciul Public Comunitar - Regim Permise de Conducere și Înmatriculare a Vehiculelor
            </h1>
          </div>
        </div>

      </header>

      {/* Meniul principal de navigare */}
      <div className="bg-black border-b-2 border-white/10 relative z-10">
        <div className="max-w-7xl mx-auto px-2 lg:px-4">
          <nav className="flex flex-wrap justify-center w-full">
            {TopNavLinks.map((link) => {
              const isActive = currentPath === link.path;
              return (
                <Link
                  key={link.path + link.label}
                  to={link.path}
                  className={`flex items-center gap-1.5 px-3 py-3 text-[10px] sm:text-xs md:text-sm font-semibold transition-all tracking-wider text-center ${
                    isActive 
                    ? 'bg-[#d97034] text-white shadow-inner' 
                    : 'text-slate-300 hover:bg-white/20 hover:text-white'
                  }`}
                >
                  <link.icon className="w-3.5 h-3.5 hidden sm:block" />
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 w-full flex flex-col md:flex-row gap-6">
        
        {/* Sidebar */}
        <aside className="w-full md:w-64 flex-shrink-0">
          <div className="bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden sticky top-6">
            <div className="bg-slate-100 p-3 border-b border-slate-200 flex items-center gap-2">
              <Menu className="w-4 h-4 text-blue-900" />
              <h3 className="font-bold text-blue-900 uppercase text-xs tracking-wider">Meniu Secțiune</h3>
            </div>
            <nav className="flex flex-col p-1.5">
              {currentSidebarMenu.map((item, index) => {
                const searchStr = location.search;
                const isActive = item.path.includes('?') 
                  ? (location.pathname + searchStr === item.path || searchStr === item.path.split('?')[1])
                  : (location.pathname === item.path && searchStr === '');
                
                return (
                  <Link
                    key={index}
                    to={item.path}
                    className={`flex items-center justify-between px-3 py-2.5 text-xs rounded-lg transition-colors group ${
                      isActive ? 'bg-blue-50 text-blue-700 font-bold border-l-4 border-blue-600' : 'text-slate-600 hover:bg-slate-50 hover:text-blue-700 font-medium'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronRight className={`w-3.5 h-3.5 transition-opacity ${isActive ? 'opacity-100 text-blue-600' : 'opacity-0 group-hover:opacity-100'}`} />
                  </Link>
                );
              })}
            </nav>
          </div>
        </aside>

        {/* Content Route */}
        <main className="flex-1 min-w-0 bg-white rounded-xl shadow-md border border-slate-200 p-5 md:p-6">
          <Outlet />
        </main>
      </div>

      {/* Footer */}
      <footer className="bg-black text-slate-400 py-6 text-sm mt-auto border-t-2 border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
          <p className="mb-2 font-semibold text-slate-300">© {new Date().getFullYear()} Instituția Prefectului - Județul Gorj.</p>
          <div className="flex flex-wrap justify-center gap-4 text-xs font-medium">
            <Link to="#" className="hover:text-yellow-400 transition-colors">Politica de confidențialitate</Link>
            <span className="text-slate-600">|</span>
            <Link to="/contact" className="hover:text-yellow-400 transition-colors">Contact</Link>
            <span className="text-slate-600">|</span>
            <Link to="/admin" className="hover:text-yellow-400 transition-colors">Autentificare Personal</Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default MainLayout;
