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
      {/* Header */}
      <header className="bg-[#002B5C] text-white shadow-lg relative overflow-hidden">
        <div className="h-1 w-full flex">
          <div className="flex-1 bg-blue-700"></div>
          <div className="flex-1 bg-yellow-400"></div>
          <div className="flex-1 bg-red-600"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-6">
            <div className="flex items-center gap-4 z-10">
              <div className="p-3 bg-white/10 rounded-xl backdrop-blur-sm border border-white/20 shadow-inner">
                <Shield className="w-12 h-12 text-yellow-400" />
              </div>
              <div>
                <h2 className="text-yellow-400 font-semibold tracking-wider text-sm uppercase mb-1">
                  Ministerul Afacerilor Interne <span className="text-white mx-2">|</span> Instituția Prefectului Județul Gorj
                </h2>
                <h1 className="text-2xl md:text-3xl font-bold leading-tight">
                  Serviciul Public Comunitar <br className="hidden md:block"/>
                  <span className="text-lg md:text-xl font-medium text-blue-200">
                    Regim Permise de Conducere și Înmatriculare a Vehiculelor
                  </span>
                </h1>
              </div>
            </div>
            
            <Shield className="absolute -right-20 -bottom-20 w-96 h-96 text-white/5 pointer-events-none transform -rotate-12" />
          </div>
        </div>

        {/* Top Navigation */}
        <div className="bg-[#001B3A] border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 hidden md:block">
            <nav className="flex flex-wrap space-x-1">
              {TopNavLinks.map((link) => (
                <Link
                  key={link.path + link.label}
                  to={link.path}
                  className={`flex items-center gap-2 px-4 py-4 text-sm font-medium transition-colors hover:bg-white/10 ${
                    currentPath === link.path ? 'bg-blue-600 text-white' : 'text-slate-300'
                  }`}
                >
                  <link.icon className="w-4 h-4" />
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex flex-col md:flex-row gap-8">
        
        {/* Sidebar */}
        <aside className="w-full md:w-72 flex-shrink-0">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden sticky top-8">
            <div className="bg-slate-100 p-4 border-b border-slate-200 flex items-center gap-2">
              <Menu className="w-5 h-5 text-slate-500" />
              <h3 className="font-semibold text-slate-800">Meniu Navigare</h3>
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
                      isActive ? 'bg-blue-50 text-blue-700 font-medium' : 'text-slate-600 hover:bg-slate-50 hover:text-blue-700'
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
        <main className="flex-1 min-w-0 bg-white rounded-xl shadow-sm border border-slate-200 p-6 md:p-8">
          <Outlet />
        </main>
      </div>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-8 text-sm mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
          <Shield className="w-8 h-8 text-slate-600 mb-4" />
          <p className="mb-2">© {new Date().getFullYear()} Instituția Prefectului - Județul Gorj. Toate drepturile rezervate.</p>
          <div className="flex space-x-4">
            <Link to="#" className="hover:text-white transition-colors">Politica de confidențialitate</Link>
            <span>|</span>
            <Link to="#" className="hover:text-white transition-colors">Termeni și condiții</Link>
            <span>|</span>
            <Link to="#" className="hover:text-white transition-colors">Hartă site</Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default MainLayout;
