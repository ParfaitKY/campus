import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, Mail, Phone, MapPin, Facebook, Twitter, Linkedin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#001030] pt-16 pb-8 text-slate-300">
      <div className="container mx-auto px-4">
        <div className="grid gap-12 md:grid-cols-4">
          {/* Brand Section */}
          <div>
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-blue-900 shadow-lg">
                <GraduationCap className="text-white" size={24} />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold leading-none text-white">CAMPUS</span>
                <span className="text-xs font-medium tracking-wider text-blue-300">ARCHIVE AFRIQUE</span>
              </div>
            </div>
            <p className="mb-6 text-sm leading-relaxed text-slate-400">
              La première plateforme numérique dédiée à la valorisation et à la diffusion du patrimoine scientifique universitaire ivoirien.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-slate-400 transition hover:text-white"><Facebook size={20} /></a>
              <a href="#" className="text-slate-400 transition hover:text-white"><Twitter size={20} /></a>
              <a href="#" className="text-slate-400 transition hover:text-white"><Linkedin size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-6 text-sm font-bold uppercase tracking-wider text-white">Navigation</h3>
            <ul className="space-y-4 text-sm">
              <li><Link to="/" className="hover:text-blue-400">Accueil</Link></li>
              <li><Link to="/buy" className="hover:text-blue-400">Catalogue</Link></li>
              <li><Link to="/upload" className="hover:text-blue-400">Publier un document</Link></li>
              <li><Link to="/about" className="hover:text-blue-400">À propos</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="mb-6 text-sm font-bold uppercase tracking-wider text-white">Légal</h3>
            <ul className="space-y-4 text-sm">
              <li><Link to="#" className="hover:text-blue-400">Conditions d'utilisation</Link></li>
              <li><Link to="#" className="hover:text-blue-400">Politique de confidentialité</Link></li>
              <li><Link to="#" className="hover:text-blue-400">Droits d'auteur</Link></li>
              <li><Link to="#" className="hover:text-blue-400">Mentions légales</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-6 text-sm font-bold uppercase tracking-wider text-white">Contact</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="mt-0.5 text-blue-500" />
                <span>Abidjan, Cocody<br />Côte d'Ivoire</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-blue-500" />
                <span>+225 07 69 53 43 05</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-blue-500" />
                <span>contact@campus-archive.ci</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 border-t border-white/10 pt-8 text-center text-sm text-slate-500">
          <p>© {new Date().getFullYear()} Campus Archive Afrique. Tous droits réservés ParfaitKy.</p>
        </div>
      </div>
    </footer>
  );
};
