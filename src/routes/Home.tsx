import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Upload, Search, BookOpen, GraduationCap, Award, Globe, ArrowRight, Sparkles } from 'lucide-react';
import { Reveal } from '../components/Reveal';

export const Home: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/buy?search=${encodeURIComponent(searchTerm)}`);
    }
  };

  const handlePillClick = (term: string) => {
    const match = term.match(/\(([^)]+)\)/);
    const searchTerm = match ? match[1] : term;
    navigate(`/buy?search=${encodeURIComponent(searchTerm)}`);
  };

  const disciplines = [
    "Sciences Économiques",
    "Droit",
    "Informatique",
    "Médecine",
    "Génie Civil",
    "Géographie",
    "Sociologie",
    "Mathématiques",
    "Physique",
    "Agriculture",
  ];

  return (
    <div className="flex min-h-screen flex-col font-sans text-slate-800">
      
      {/* HERO SECTION INTUITIVE */}
      <div className="relative flex flex-col items-center justify-center overflow-hidden bg-[#001030] pt-20 pb-32 text-center text-white lg:min-h-[90vh]">
        
        <div 
          className="absolute inset-0 z-0 opacity-30 mix-blend-overlay" 
          style={{
            backgroundImage: 'url("https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=2070&auto=format&fit=crop")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            filter: 'grayscale(50%)'
          }}
        />
        <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#001030] via-[#001030]/95 to-[#0f172a]" />

        <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center px-4">
          
          <Reveal animation="animate-fade-in-up">
            <div className="mb-8 inline-flex items-center rounded-full border border-blue-400/20 bg-blue-900/30 px-4 py-2 text-sm font-medium text-blue-200 backdrop-blur-md">
              <Sparkles size={16} className="mr-2 text-yellow-400" />
              <span>Plateforme officielle des universités ivoiriennes</span>
            </div>
          </Reveal>

          <Reveal animation="animate-fade-in-up" delay="100ms">
            <h1 className="mb-6 max-w-4xl text-5xl font-extrabold leading-tight tracking-tight md:text-7xl">
              Le savoir académique <br className="hidden md:block" />
              <span className="bg-gradient-to-r from-yellow-400 via-orange-400 to-red-500 bg-clip-text text-transparent">à portée de main</span>
            </h1>
          </Reveal>

          <Reveal animation="animate-fade-in-up" delay="200ms">
            <p className="mb-12 max-w-2xl text-lg leading-relaxed text-slate-300 md:text-xl">
              Accédez à la plus grande bibliothèque numérique de Côte d'Ivoire : thèses, mémoires, articles et rapports de stage validés.
            </p>
          </Reveal>

          <Reveal animation="animate-fade-in-up" delay="300ms" className="w-full max-w-3xl">
            <form onSubmit={handleSearch} className="group relative flex items-center overflow-hidden rounded-full bg-white/10 p-2 shadow-2xl ring-1 ring-white/20 backdrop-blur-xl transition-all focus-within:bg-white/20 focus-within:ring-yellow-400/50 hover:bg-white/15">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-blue-900">
                <Search size={24} />
              </div>
              <input
                type="text"
                placeholder="Recherchez un sujet, un auteur, une université..."
                className="flex-1 border-none bg-transparent px-6 text-lg text-white placeholder-blue-200/70 outline-none"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <button
                type="submit"
                className="hidden rounded-full bg-yellow-500 px-8 py-3 font-bold text-blue-900 transition hover:bg-yellow-400 md:block"
              >
                Trouver
              </button>
            </form>
            
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <span className="py-1 text-sm text-slate-400">Tendances :</span>
              {['Université Félix Houphouët-Boigny (UFHB)', 'Institut National Polytechnique (INPHB)', 'Université Nangui Abrogoua (UNA)', 'Université Alassane Ouattara (UAO)'].map((tag) => (
                <button 
                  key={tag}
                  onClick={() => handlePillClick(tag)}
                  className="rounded-full bg-white/5 px-4 py-1.5 text-sm font-medium text-blue-200 hover:bg-white/10 hover:text-white transition border border-white/5 hover:border-white/20"
                >
                  {tag}
                </button>
              ))}
            </div>
          </Reveal>

        </div>
      </div>

      {/* FEATURES / ACTIONS GRID */}
      <div className="relative z-20 mx-auto -mt-24 grid w-full max-w-6xl grid-cols-1 gap-6 px-4 md:grid-cols-3">
        <Reveal delay="0ms">
          <div className="group relative overflow-hidden rounded-2xl bg-white p-8 shadow-xl transition-all hover:-translate-y-2 hover:shadow-2xl h-full">
            <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
              <BookOpen size={32} />
            </div>
            <h3 className="mb-3 text-2xl font-bold text-slate-800">Consulter</h3>
            <p className="mb-6 text-slate-600">Parcourez notre catalogue complet de documents classés par filière et niveau.</p>
            <Link to="/buy" className="inline-flex items-center font-bold text-blue-600 hover:text-blue-800">
              Voir le catalogue <ArrowRight size={20} className="ml-2 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>

        <Reveal delay="200ms">
          <div className="group relative overflow-hidden rounded-2xl bg-white p-8 shadow-xl transition-all hover:-translate-y-2 hover:shadow-2xl h-full">
            <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-yellow-50 text-yellow-600 group-hover:bg-yellow-500 group-hover:text-white transition-colors">
              <Upload size={32} />
            </div>
            <h3 className="mb-3 text-2xl font-bold text-slate-800">Publier</h3>
            <p className="mb-6 text-slate-600">Partagez vos travaux de recherche et monétisez votre savoir avec la communauté.</p>
            <Link to="/upload" className="inline-flex items-center font-bold text-yellow-600 hover:text-yellow-700">
              Déposer un document <ArrowRight size={20} className="ml-2 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>

        <Reveal delay="400ms">
          <div className="group relative overflow-hidden rounded-2xl bg-blue-600 p-8 text-white shadow-xl transition-all hover:-translate-y-2 hover:shadow-2xl h-full">
            <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-white/20 text-white backdrop-blur-sm">
              <GraduationCap size={32} />
            </div>
            <h3 className="mb-3 text-2xl font-bold">Universités</h3>
            <p className="mb-6 text-blue-100">Un réseau interconnecté avec les plus grandes institutions (UFHB, INPHB, UNA).</p>
            <div className="flex gap-4 opacity-80">
              <Globe size={24} className="animate-float" />
              <Award size={24} className="animate-float delay-700" />
            </div>
          </div>
        </Reveal>
      </div>

      {/* DISCIPLINES GRID */}
      <div className="bg-slate-50 py-24">
        <div className="container mx-auto px-4">
          <Reveal className="mb-12 text-center">
            <h2 className="text-3xl font-bold text-slate-900">Explorer par Discipline</h2>
            <p className="mt-4 text-slate-600">Trouvez les ressources pertinentes pour votre domaine d'étude</p>
          </Reveal>
          
          <div className="flex flex-wrap justify-center gap-4">
            {disciplines.map((discipline, index) => (
              <Reveal key={discipline} animation="animate-scale-in" delay={`${index * 50}ms`}>
                <button
                  onClick={() => handlePillClick(discipline)}
                  className="group flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-6 py-4 text-lg font-medium text-slate-700 shadow-sm transition-all hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 hover:shadow-md"
                >
                  {discipline}
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
};
