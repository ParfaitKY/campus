import React, { useState } from 'react';
import { Document } from '../types';
import { Eye, Download, Lock } from 'lucide-react';
import { PreviewModal } from './PreviewModal';
import { useNavigate } from 'react-router-dom';
import { useDocuments } from '../context/DocumentsContext';

interface DocumentCardProps {
  document: Document;
}

export const DocumentCard: React.FC<DocumentCardProps> = ({ document }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();
  const { isSubscribed } = useDocuments();

  const handleAction = () => {
    if (isSubscribed) {
      // Logic to download
      alert(`Téléchargement lancé pour : ${document.title}`);
    } else {
      navigate('/checkout/subscription'); // Redirect to subscription checkout
    }
  };

  return (
    <>
      <div className="flex flex-col overflow-hidden rounded-lg bg-white shadow-md transition hover:shadow-lg">
        <img
          src={document.coverImage}
          alt={document.title}
          className="h-48 w-full object-cover"
        />
        <div className="flex flex-1 flex-col p-4">
          <div className="mb-2 flex items-start justify-between">
            <span className="rounded bg-blue-100 px-2 py-1 text-xs font-semibold text-blue-800">
              {document.type}
            </span>
            <span className="rounded-full bg-yellow-100 px-2 py-0.5 text-xs font-bold text-yellow-800 border border-yellow-200">
              Premium
            </span>
          </div>
          <h3 className="mb-2 text-lg font-bold text-gray-900 line-clamp-2">{document.title}</h3>
          <p className="mb-4 text-sm text-gray-600">{document.author}</p>
          <p className="mb-4 flex-1 text-xs text-gray-500 line-clamp-3">{document.university}</p>
          
          <div className="mt-auto flex gap-2">
            <button
              onClick={() => setIsModalOpen(true)}
              className="flex flex-1 items-center justify-center gap-2 rounded-md border border-gray-300 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              <Eye size={16} />
              Aperçu
            </button>
            <button
              onClick={handleAction}
              className={`flex flex-1 items-center justify-center gap-2 rounded-md py-2 text-sm font-medium text-white transition ${
                isSubscribed 
                  ? 'bg-green-600 hover:bg-green-700' 
                  : 'bg-blue-900 hover:bg-blue-800'
              }`}
            >
              {isSubscribed ? <Download size={16} /> : <Lock size={16} />}
              {isSubscribed ? 'Télécharger' : "S'abonner"}
            </button>
          </div>
        </div>
      </div>

      <PreviewModal
        document={document}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onBuy={() => navigate('/checkout/subscription')}
      />
    </>
  );
};
