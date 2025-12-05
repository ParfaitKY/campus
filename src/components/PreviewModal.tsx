import React from 'react';
import { Document } from '../types';
import { X, CheckCircle } from 'lucide-react';

interface PreviewModalProps {
  document: Document;
  isOpen: boolean;
  onClose: () => void;
  onBuy: (id: string) => void;
}

export const PreviewModal: React.FC<PreviewModalProps> = ({ document, isOpen, onClose, onBuy }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-2xl rounded-2xl bg-white p-0 shadow-2xl overflow-hidden">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-10 rounded-full bg-white/80 p-1 text-gray-500 hover:bg-white hover:text-gray-700"
        >
          <X size={24} />
        </button>

        <div className="flex flex-col md:flex-row">
          {/* Image Section */}
          <div className="relative h-48 md:h-auto md:w-1/3">
            <img
              src={document.coverImage}
              alt={document.title}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 to-transparent md:bg-gradient-to-r"></div>
          </div>

          {/* Content Section */}
          <div className="flex-1 p-8">
            <div className="mb-4">
              <span className="inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-800">
                {document.type}
              </span>
            </div>
            
            <h2 className="mb-2 text-xl font-bold text-slate-900 leading-tight">{document.title}</h2>
            <p className="mb-4 text-sm text-slate-500">Par <span className="font-medium text-slate-700">{document.author}</span> • {document.university}</p>

            <div className="mb-6 rounded-lg bg-slate-50 p-4 text-sm text-slate-600 border border-slate-100">
              <h3 className="mb-1 font-semibold text-slate-800">Résumé</h3>
              <p className="line-clamp-4">{document.abstract}</p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-t border-slate-100 pt-6">
              <div className="flex items-center gap-2 text-sm text-green-600 font-medium">
                <CheckCircle size={16} />
                <span>Inclus dans l'abonnement</span>
              </div>
              <button
                onClick={() => onBuy(document.id)}
                className="rounded-xl bg-blue-600 px-6 py-3 font-bold text-white transition hover:bg-blue-700 shadow-lg hover:shadow-blue-500/30"
              >
                S'abonner pour accéder
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
