import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDocuments } from '../context/DocumentsContext';
import { Download, Lock, FileText, CheckCircle } from 'lucide-react';

export const Document: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { getDocumentById, isSubscribed } = useDocuments();
  const navigate = useNavigate();

  const document = getDocumentById(id || '');

  if (!document) {
    return <div className="p-8 text-center">Document non trouvé</div>;
  }

  const handleAction = () => {
    if (isSubscribed) {
      alert('Téléchargement du fichier mock...');
    } else {
      navigate('/checkout/subscription');
    }
  };

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="animate-fade-in-up overflow-hidden rounded-xl bg-white shadow-lg">
        <div className="h-64 w-full relative">
          <img
            src={document.coverImage}
            alt={document.title}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          <div className="absolute bottom-6 left-8 text-white">
             <span className="mb-2 inline-block rounded-full bg-white/20 backdrop-blur-sm border border-white/30 px-3 py-1 text-sm font-semibold">
                {document.type}
              </span>
          </div>
        </div>
        
        <div className="p-8">
          <div className="mb-6 flex flex-col items-start justify-between gap-6 md:flex-row">
            <div className="flex-1">
              <h1 className="mb-3 text-3xl font-bold text-blue-900 leading-tight">{document.title}</h1>
              <p className="text-lg text-gray-600">Par <span className="font-semibold text-gray-800">{document.author}</span></p>
            </div>
            
            <div className="flex flex-col items-end gap-3 w-full md:w-auto">
              {isSubscribed ? (
                <button
                  className="flex w-full md:w-auto items-center justify-center gap-2 rounded-xl bg-green-600 px-8 py-4 font-bold text-white hover:bg-green-700 shadow-lg transition"
                  onClick={handleAction}
                >
                  <Download size={20} />
                  Télécharger maintenant
                </button>
              ) : (
                <div className="flex flex-col gap-2 w-full md:w-auto">
                  <button
                    onClick={handleAction}
                    className="flex w-full md:w-auto items-center justify-center gap-2 rounded-xl bg-blue-600 px-8 py-4 font-bold text-white hover:bg-blue-700 shadow-lg transition hover:shadow-blue-500/30"
                  >
                    <Lock size={20} />
                    S'abonner pour télécharger
                  </button>
                  <span className="text-xs text-center text-gray-500">Accès illimité à 10 000 FCFA/an</span>
                </div>
              )}
            </div>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <div className="col-span-2 space-y-8">
              <section>
                <h2 className="mb-4 flex items-center gap-2 text-xl font-bold text-gray-800">
                  <FileText className="text-yellow-500" />
                  Résumé
                </h2>
                <p className="leading-relaxed text-gray-600 text-lg">{document.abstract}</p>
              </section>

              <section>
                <h3 className="mb-3 font-semibold text-gray-800">Mots-clés</h3>
                <div className="flex flex-wrap gap-2">
                  {document.keywords.map((keyword, idx) => (
                    <span key={idx} className="rounded-full bg-blue-50 px-4 py-1.5 text-sm font-medium text-blue-700 hover:bg-blue-100 transition">
                      {keyword}
                    </span>
                  ))}
                </div>
              </section>

              {!isSubscribed && (
                <div className="rounded-xl bg-gradient-to-r from-blue-50 to-indigo-50 p-6 border border-blue-100">
                  <h3 className="mb-2 font-bold text-blue-900">Pourquoi s'abonner ?</h3>
                  <ul className="space-y-2 text-sm text-blue-800">
                    <li className="flex items-center gap-2"><CheckCircle size={16} className="text-green-600"/> Accès illimité à tous les documents</li>
                    <li className="flex items-center gap-2"><CheckCircle size={16} className="text-green-600"/> Téléchargements instantanés PDF</li>
                    <li className="flex items-center gap-2"><CheckCircle size={16} className="text-green-600"/> Soutenez la recherche académique</li>
                  </ul>
                </div>
              )}
            </div>

            <div className="rounded-xl bg-gray-50 p-6 border border-gray-100 h-fit">
              <h3 className="mb-6 font-bold text-blue-900 border-b border-gray-200 pb-2">Fiche Technique</h3>
              <ul className="space-y-4 text-sm text-gray-600">
                <li>
                  <span className="block text-xs font-bold uppercase tracking-wider text-gray-400">Université</span>
                  <span className="font-medium text-gray-800">{document.university}</span>
                </li>
                <li>
                  <span className="block text-xs font-bold uppercase tracking-wider text-gray-400">Année Académique</span>
                  <span className="font-medium text-gray-800">{document.academicYear}</span>
                </li>
                <li>
                  <span className="block text-xs font-bold uppercase tracking-wider text-gray-400">Directeur de recherche</span>
                  <span className="font-medium text-gray-800">{document.supervisor || 'Non spécifié'}</span>
                </li>
                <li>
                  <span className="block text-xs font-bold uppercase tracking-wider text-gray-400">Pays</span>
                  <span className="font-medium text-gray-800">{document.country}</span>
                </li>
                <li>
                  <span className="block text-xs font-bold uppercase tracking-wider text-gray-400">Date de soutenance</span>
                  <span className="font-medium text-gray-800">{document.defenseDate || 'Non spécifiée'}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
