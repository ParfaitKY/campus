import React from 'react';
import { BookOpen, Users, Shield, Globe } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { Counter } from '../components/Counter';

export const About: React.FC = () => {
  return (
    <div className="container mx-auto py-12 px-4">
      {/* En-tête */}
      <Reveal animation="animate-fade-in-up" className="mb-16 text-center">
        <h1 className="mb-4 text-4xl font-bold text-blue-900">À propos de Campus Archive Afrique</h1>
        <p className="mx-auto max-w-2xl text-lg text-gray-600">
          La première plateforme numérique dédiée à la valorisation et à la diffusion du patrimoine scientifique universitaire ivoirien.
        </p>
      </Reveal>

      {/* Notre Mission */}
      <div className="mb-20 grid gap-12 md:grid-cols-2 items-center">
        <Reveal animation="animate-slide-in-right">
          <h2 className="mb-6 text-3xl font-bold text-slate-800">Notre Mission</h2>
          <div className="space-y-4 text-gray-700 leading-relaxed">
            <p>
              Campus Archive Afrique est née d'un constat simple : des milliers de travaux de recherche (thèses, mémoires, articles) produits chaque année dans nos universités restent inaccessibles au grand public et aux autres chercheurs.
            </p>
            <p>
              Notre mission est de <strong>démocratiser l'accès au savoir</strong> en créant un pont numérique entre les étudiants, les chercheurs et le monde professionnel. Nous croyons que le partage de la connaissance est le moteur du développement de notre continent.
            </p>
          </div>
        </Reveal>
        <Reveal animation="animate-scale-in" className="rounded-2xl overflow-hidden shadow-xl h-64 md:h-auto">
          <img 
            src="https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?q=80&w=2070&auto=format&fit=crop" 
            alt="Bibliothèque universitaire" 
            className="w-full h-full object-cover"
          />
        </Reveal>
      </div>

      {/* Chiffres Clés */}
      <Reveal animation="animate-fade-in-up" delay="300ms" className="mb-20 rounded-2xl bg-blue-900 py-12 text-white shadow-lg">
        <div className="grid gap-8 text-center md:grid-cols-4">
          <div className="animate-float">
            <div className="mb-2 text-4xl font-bold text-yellow-400">
              <Counter end={15} suffix="k+" />
            </div>
            <div className="text-blue-200">Documents archivés</div>
          </div>
          <div className="animate-float delay-200">
            <div className="mb-2 text-4xl font-bold text-yellow-400">
              <Counter end={5} />
            </div>
            <div className="text-blue-200">Universités partenaires</div>
          </div>
          <div className="animate-float delay-400">
            <div className="mb-2 text-4xl font-bold text-yellow-400">
              <Counter end={12} />
            </div>
            <div className="text-blue-200">Disciplines couvertes</div>
          </div>
          <div className="animate-float delay-600">
            <div className="mb-2 text-4xl font-bold text-yellow-400">
              24/7
            </div>
            <div className="text-blue-200">Accès en ligne</div>
          </div>
        </div>
      </Reveal>

      {/* Nos Valeurs */}
      <div className="mb-20">
        <Reveal animation="animate-fade-in-up" className="mb-12 text-center">
          <h2 className="text-3xl font-bold text-slate-800">Nos Valeurs Fondamentales</h2>
        </Reveal>
        <div className="grid gap-8 md:grid-cols-3">
          <Reveal animation="animate-scale-in" delay="100ms">
            <div className="rounded-xl bg-white p-8 shadow-md transition hover:-translate-y-1 hover:shadow-xl h-full">
              <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
                <BookOpen size={32} />
              </div>
              <h3 className="mb-3 text-xl font-bold text-slate-800">Excellence Académique</h3>
              <p className="text-gray-600">
                Nous ne publions que des documents validés par des comités académiques rigoureux pour garantir la fiabilité des informations.
              </p>
            </div>
          </Reveal>

          <Reveal animation="animate-scale-in" delay="200ms">
            <div className="rounded-xl bg-white p-8 shadow-md transition hover:-translate-y-1 hover:shadow-xl h-full">
              <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-lg bg-green-100 text-green-600">
                <Users size={32} />
              </div>
              <h3 className="mb-3 text-xl font-bold text-slate-800">Accessibilité</h3>
              <p className="text-gray-600">
                Nous rendons le savoir accessible à tous, étudiants comme professionnels, à travers une plateforme intuitive et abordable.
              </p>
            </div>
          </Reveal>

          <Reveal animation="animate-scale-in" delay="300ms">
            <div className="rounded-xl bg-white p-8 shadow-md transition hover:-translate-y-1 hover:shadow-xl h-full">
              <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-lg bg-purple-100 text-purple-600">
                <Shield size={32} />
              </div>
              <h3 className="mb-3 text-xl font-bold text-slate-800">Intégrité</h3>
              <p className="text-gray-600">
                Nous respectons scrupuleusement le droit d'auteur et la propriété intellectuelle de chaque contributeur sur notre plateforme.
              </p>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Partenaires */}
      <div className="text-center">
        <Reveal animation="animate-fade-in-up">
          <h2 className="mb-8 text-2xl font-bold text-slate-800">Ils nous font confiance</h2>
          <div className="flex flex-wrap justify-center gap-8 opacity-70 grayscale transition hover:grayscale-0">
              <div className="flex items-center gap-2 text-xl font-bold text-slate-600">
                  <Globe className="text-blue-900" /> Ministère de l'Enseignement Supérieur
              </div>
              <span className="text-slate-300 text-2xl">•</span>
              <div className="flex items-center gap-2 text-xl font-bold text-slate-600">
                  <Globe className="text-blue-900" /> CAMES
              </div>
              <span className="text-slate-300 text-2xl">•</span>
              <div className="flex items-center gap-2 text-xl font-bold text-slate-600">
                  <Globe className="text-blue-900" /> UVCI
              </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
};
