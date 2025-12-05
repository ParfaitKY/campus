import React, { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useDocuments } from '../context/DocumentsContext';
import { DocumentCard } from '../components/DocumentCard';
import { Search } from 'lucide-react';
import { Reveal } from '../components/Reveal';

export const Buy: React.FC = () => {
  const { documents } = useDocuments();
  const [searchParams] = useSearchParams();
  const searchTerm = searchParams.get('search') || '';

  const filteredDocuments = useMemo(() => {
    if (!searchTerm) return documents;
    
    const lowerTerm = searchTerm.toLowerCase();
    return documents.filter(doc => 
      doc.title.toLowerCase().includes(lowerTerm) ||
      doc.keywords.some(k => k.toLowerCase().includes(lowerTerm)) ||
      doc.type.toLowerCase().includes(lowerTerm) ||
      doc.university.toLowerCase().includes(lowerTerm) ||
      doc.abstract.toLowerCase().includes(lowerTerm)
    );
  }, [documents, searchTerm]);

  return (
    <div className="container mx-auto min-h-screen px-4 py-8">
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <Reveal animation="animate-slide-in-right">
          <h2 className="text-3xl font-bold text-blue-900">Catalogue des documents</h2>
        </Reveal>
        {searchTerm && (
          <Reveal animation="animate-fade-in-up">
            <div className="flex items-center gap-2 rounded-lg bg-blue-50 px-4 py-2 text-blue-800">
              <Search size={20} />
              <span>Résultats pour : <strong>{searchTerm}</strong> ({filteredDocuments.length})</span>
            </div>
          </Reveal>
        )}
      </div>
      
      {filteredDocuments.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredDocuments.map((doc, index) => (
            <Reveal key={doc.id} animation="animate-fade-in-up" delay={`${(index % 4) * 100}ms`}>
              <DocumentCard document={doc} />
            </Reveal>
          ))}
        </div>
      ) : (
        <Reveal className="mt-20 text-center text-gray-500">
          <p className="text-xl">Aucun document trouvé pour "{searchTerm}"</p>
          <p className="mt-2">Essayez d'autres mots-clés ou parcourez tout le catalogue.</p>
        </Reveal>
      )}
    </div>
  );
};
