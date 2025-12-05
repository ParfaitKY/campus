import React, { useState } from 'react';
import { useDocuments } from '../context/DocumentsContext';
import { useNavigate } from 'react-router-dom';
import { DocumentType } from '../types';

export const DocumentForm: React.FC = () => {
  const { addDocument } = useDocuments();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    title: '',
    type: 'Master' as DocumentType,
    author: '',
    supervisor: '',
    university: '',
    country: '',
    academicYear: '',
    defenseDate: '',
    abstract: '',
    keywords: '',
    coverImage: '',
    price: 0,
    fileUrl: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'price' ? parseFloat(value) : value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addDocument({
      ...formData,
      keywords: formData.keywords.split(',').map(k => k.trim()),
      price: Number(formData.price)
    });
    navigate('/buy');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 rounded-lg bg-white p-8 shadow-md">
      <h2 className="text-2xl font-bold text-blue-900">Publier un document</h2>
      
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">Titre</label>
          <input required name="title" value={formData.title} onChange={handleChange} className="w-full rounded-md border border-gray-300 p-2" />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">Type</label>
          <select name="type" value={formData.type} onChange={handleChange} className="w-full rounded-md border border-gray-300 p-2">
            <option value="Licence">Licence</option>
            <option value="Master">Master</option>
            <option value="Doctorat">Doctorat</option>
            <option value="BTS">BTS</option>
            <option value="Rapport de stage">Rapport de stage</option>
          </select>
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">Auteur</label>
          <input required name="author" value={formData.author} onChange={handleChange} className="w-full rounded-md border border-gray-300 p-2" />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">Directeur / Encadreur</label>
          <input name="supervisor" value={formData.supervisor} onChange={handleChange} className="w-full rounded-md border border-gray-300 p-2" />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">Université - UFR - Filière</label>
          <input required name="university" value={formData.university} onChange={handleChange} className="w-full rounded-md border border-gray-300 p-2" />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">Pays</label>
          <input required name="country" value={formData.country} onChange={handleChange} className="w-full rounded-md border border-gray-300 p-2" />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">Année Académique</label>
          <input required name="academicYear" value={formData.academicYear} onChange={handleChange} placeholder="ex: 2022-2023" className="w-full rounded-md border border-gray-300 p-2" />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">Date de soutenance</label>
          <input type="date" name="defenseDate" value={formData.defenseDate} onChange={handleChange} className="w-full rounded-md border border-gray-300 p-2" />
        </div>
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">Résumé</label>
        <textarea required name="abstract" value={formData.abstract} onChange={handleChange} rows={4} className="w-full rounded-md border border-gray-300 p-2" />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">Mots-clés (séparés par des virgules)</label>
        <input required name="keywords" value={formData.keywords} onChange={handleChange} placeholder="TIC, économie, croissance" className="w-full rounded-md border border-gray-300 p-2" />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">URL Image Couverture</label>
          <input required name="coverImage" value={formData.coverImage} onChange={handleChange} placeholder="https://..." className="w-full rounded-md border border-gray-300 p-2" />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">Prix (FCFA)</label>
          <input required type="number" min="0" step="100" name="price" value={formData.price} onChange={handleChange} className="w-full rounded-md border border-gray-300 p-2" />
        </div>
      </div>

      <button type="submit" className="w-full rounded-md bg-blue-900 py-3 font-bold text-white transition hover:bg-blue-800">
        Publier le document
      </button>
    </form>
  );
};
