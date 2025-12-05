import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, Menu, User, ChevronDown } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const universities = [
    { name: "Université Félix Houphouët-Boigny", code: "UFHB", color: "bg-blue-100 text-blue-700" },
    { name: "Institut National Polytechnique", code: "INPHB", color: "bg-red-100 text-red-700" },
    { name: "Université Nangui Abrogoua", code: "UNA", color: "bg-green-100 text-green-700" },
    { name: "Université Alassane Ouattara", code: "UAO", color: "bg-orange-100 text-orange-700" },
    { name: "Université Péléforo Gon Coulibaly", code: "UPGC", color: "bg-purple-100 text-purple-700" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-[#001030] shadow-md">
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-blue-900 shadow-lg transition group-hover:scale-105">
            <GraduationCap className="text-white" size={24} />
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-bold leading-none text-white">CAMPUS</span>
            <span className="text-xs font-medium tracking-wider text-blue-300">ARCHIVE AFRIQUE</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          <Link to="/buy" className="text-sm font-medium text-slate-300 transition hover:text-white">Catalogue</Link>
          
          {/* Dropdown Universités Amélioré */}
          <div className="group relative">
            <button className="flex items-center gap-1 py-6 text-sm font-medium text-slate-300 transition hover:text-white">
              Universités <ChevronDown size={16} className="transition group-hover:rotate-180" />
            </button>
            
            {/* Dropdown Menu */}
            <div className="absolute left-1/2 top-full hidden w-80 -translate-x-1/2 flex-col rounded-2xl bg-white p-2 shadow-2xl ring-1 ring-black/5 animate-in fade-in slide-in-from-top-2 group-hover:flex">
              <div className="mb-2 px-4 py-2 text-xs font-bold uppercase tracking-wider text-gray-400">
                Institutions Partenaires
              </div>
              {universities.map((uni) => (
                <Link 
                  key={uni.code}
                  to={`/buy?search=${uni.code}`} 
                  className="flex items-center gap-3 rounded-xl p-3 transition hover:bg-slate-50"
                >
                  <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${uni.color} font-bold`}>
                    {uni.code.substring(0, 1)}
                  </div>
                  <div className="flex flex-col">
                    <span className="font-semibold text-slate-800">{uni.code}</span>
                    <span className="text-xs text-slate-500 line-clamp-1">{uni.name}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <Link to="/about" className="text-sm font-medium text-slate-300 transition hover:text-white">À propos</Link>
          
          <div className="flex items-center gap-4 pl-4 border-l border-white/10">
            <Link 
              to="/upload" 
              className="rounded-full bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20 hover:scale-105"
            >
              Publier
            </Link>
            <button className="flex h-10 w-10 items-center justify-center rounded-full bg-yellow-500 text-blue-900 shadow-lg transition hover:bg-yellow-400 hover:scale-110">
              <User size={20} />
            </button>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="rounded-lg p-2 text-white md:hidden hover:bg-white/10"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <Menu size={24} />
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMenuOpen && (
        <div className="border-t border-white/10 bg-[#001030] px-4 py-4 md:hidden">
          <div className="flex flex-col space-y-4">
            <Link to="/buy" className="text-slate-300 hover:text-white">Catalogue</Link>
            <div className="py-2">
              <span className="mb-2 block text-xs font-bold uppercase text-slate-500">Universités</span>
              {universities.map(uni => (
                <Link key={uni.code} to={`/buy?search=${uni.code}`} className="block py-2 text-sm text-slate-300 hover:text-white">
                  {uni.name} ({uni.code})
                </Link>
              ))}
            </div>
            <Link to="/about" className="text-slate-300 hover:text-white">À propos</Link>
            <Link to="/upload" className="font-semibold text-yellow-500">Publier un document</Link>
          </div>
        </div>
      )}
    </nav>
  );
};
