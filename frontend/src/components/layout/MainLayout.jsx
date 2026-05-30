import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Shield, ChevronRight, Menu, Home as HomeIcon, FileText, Car, CalendarCheck, Phone, Clock, BellRing } from 'lucide-react';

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
      {/* Header cu aspect oficial */}
      <header className="bg-gradient-to-r from-[#001B3A] via-[#002B5C] to-[#001B3A] text-white shadow-xl relative overflow-hidden">
        {/* Liniile tricolore sus */}
        <div className="h-1.5 w-full flex">
          <div className="flex-1 bg-blue-700"></div>
          <div className="flex-1 bg-yellow-400"></div>
          <div className="flex-1 bg-red-600"></div>
        </div>
        
        {/* Steaua MAI in background - efect subtil */}
        <div className="absolute left-10 top-1/2 -translate-y-1/2 opacity-10 pointer-events-none">
          <svg width="200" height="200" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="currentColor"/>
          </svg>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-center md:justify-between gap-6 md:gap-12">
            
            {/* Stanga: MAI */}
            <div className="text-center md:text-right flex-1">
              <h2 className="text-xl md:text-2xl font-bold tracking-wide text-white uppercase drop-shadow-md">
                Ministerul Afacerilor Interne
              </h2>
            </div>
            
            {/* Centru: Stema / Emblema */}
            <div className="shrink-0 flex flex-col items-center">
              <div className="w-24 h-28 bg-gradient-to-b from-yellow-400 to-yellow-600 rounded-b-full rounded-t-sm shadow-[0_0_20px_rgba(250,204,21,0.3)] border-2 border-yellow-300 flex items-center justify-center overflow-hidden">
                <Shield className="w-14 h-14 text-blue-900 drop-shadow-sm" />
              </div>
            </div>

            {/* Dreapta: Institutia Prefectului */}
            <div className="text-center md:text-left flex-1">
              <h2 className="text-xl md:text-2xl font-bold tracking-wide text-white uppercase drop-shadow-md">
                Instituția Prefectului - Județul Gorj
              </h2>
            </div>
            
          </div>

          <div className="mt-8 text-center border-t border-white/20 pt-6">
            <h1 className="text-xl md:text-3xl font-extrabold text-blue-100 uppercase tracking-wider drop-shadow-lg">
              Serviciul Public Comunitar
            </h1>
            <h3 className="text-lg md:text-xl text-yellow-400 font-medium mt-1 uppercase tracking-widest drop-shadow-md">
              Regim Permise de Conducere și Înmatriculare a Vehiculelor
            </h3>
          </div>
        </div>

        {/* Meniul principal de navigare */}
        <div className="bg-[#000d1e] border-b border-blue-900/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 overflow-x-auto">
            <nav className="flex items-center min-w-max">
              {TopNavLinks.map((link) => {
                const isActive = currentPath === link.path;
                return (
                  <Link
                    key={link.path + link.label}
                    to={link.path}
                    className={`flex items-center gap-2 px-5 py-4 text-sm font-semibold transition-all uppercase tracking-wide ${
                      isActive 
                      ? 'bg-blue-600 text-white shadow-[inset_0_-3px_0_0_rgba(250,204,21,1)]' 
                      : 'text-slate-300 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <link.icon className="w-4 h-4" />
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex flex-col md:flex-row gap-8">
        
        {/* Sidebar */}
        <aside className="w-full md:w-72 flex-shrink-0">
          <div className="bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden sticky top-8">
            <div className="bg-slate-100 p-4 border-b border-slate-200 flex items-center gap-2">
              <Menu className="w-5 h-5 text-blue-900" />
              <h3 className="font-bold text-blue-900 uppercase text-sm tracking-wider">Meniu Secțiune</h3>
            </div>
            <nav className="flex flex-col p-2">
              {currentSidebarMenu.map((item, index) => {
                const searchStr = location.search;
                const isActive = item.path.includes('?') 
                  ? (location.pathname + searchStr === item.path || searchStr === item.path.split('?')[1])
                  : (location.pathname === item.path && searchStr === '');
                
                return (
                  <Link
                    key={index}
                    to={item.path}
                    className={`flex items-center justify-between px-4 py-3 text-sm rounded-lg transition-colors group ${
                      isActive ? 'bg-blue-50 text-blue-700 font-bold border-l-4 border-blue-600' : 'text-slate-600 hover:bg-slate-50 hover:text-blue-700 font-medium'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronRight className={`w-4 h-4 transition-opacity ${isActive ? 'opacity-100 text-blue-600' : 'opacity-0 group-hover:opacity-100'}`} />
                  </Link>
                );
              })}
            </nav>
          </div>
        </aside>

        {/* Content Route */}
        <main className="flex-1 min-w-0 bg-white rounded-xl shadow-md border border-slate-200 p-6 md:p-8">
          <Outlet />
        </main>
      </div>

      {/* Footer */}
      <footer className="bg-[#001B3A] text-slate-400 py-10 text-sm mt-auto border-t-4 border-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
          <Shield className="w-10 h-10 text-slate-600 mb-6" />
          <p className="mb-3 font-semibold text-slate-300">© {new Date().getFullYear()} Instituția Prefectului - Județul Gorj.</p>
          <p className="mb-6 text-xs">Serviciul Public Comunitar Regim Permise de Conducere și Înmatriculare a Vehiculelor</p>
          <div className="flex flex-wrap justify-center gap-4 text-xs font-medium">
            <Link to="#" className="hover:text-yellow-400 transition-colors">Politica de confidențialitate</Link>
            <span className="text-slate-600">|</span>
            <Link to="#" className="hover:text-yellow-400 transition-colors">Termeni și condiții</Link>
            <span className="text-slate-600">|</span>
            <Link to="#" className="hover:text-yellow-400 transition-colors">Hartă site</Link>
            <span className="text-slate-600">|</span>
            <Link to="/admin" className="hover:text-yellow-400 transition-colors">Autentificare Personal</Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default MainLayout;
