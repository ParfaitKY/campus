import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Document } from '../types';
import { mockDocuments as initialMockDocuments } from '../data/mockDocuments';

interface DocumentsContextType {
  documents: Document[];
  addDocument: (doc: Omit<Document, 'id' | 'isPaid'>) => void;
  markAsPaid: (id: string) => void;
  getDocumentById: (id: string) => Document | undefined;
  isSubscribed: boolean;
  subscribe: () => void;
}

const DocumentsContext = createContext<DocumentsContextType | undefined>(undefined);

export const useDocuments = () => {
  const context = useContext(DocumentsContext);
  if (!context) {
    throw new Error('useDocuments must be used within a DocumentsProvider');
  }
  return context;
};

interface DocumentsProviderProps {
  children: ReactNode;
}

export const DocumentsProvider: React.FC<DocumentsProviderProps> = ({ children }) => {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [isSubscribed, setIsSubscribed] = useState(false);

  useEffect(() => {
    // Use a new key to force refresh of mock data with images
    const STORAGE_KEY = 'campus_documents_v3';
    const storedDocs = localStorage.getItem(STORAGE_KEY);
    
    if (storedDocs) {
      setDocuments(JSON.parse(storedDocs));
    } else {
      setDocuments(initialMockDocuments);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initialMockDocuments));
    }

    // Check subscription status
    const subStatus = localStorage.getItem('campus_subscription_status');
    if (subStatus === 'active') {
      setIsSubscribed(true);
    }
  }, []);

  useEffect(() => {
    if (documents.length > 0) {
      localStorage.setItem('campus_documents_v3', JSON.stringify(documents));
    }
  }, [documents]);

  const addDocument = (newDocData: Omit<Document, 'id' | 'isPaid'>) => {
    const newDoc: Document = {
      ...newDocData,
      id: `doc-${Date.now()}`,
      isPaid: false,
    };
    setDocuments(prev => [...prev, newDoc]);
  };

  const markAsPaid = (id: string) => {
    setDocuments(prev =>
      prev.map(doc => (doc.id === id ? { ...doc, isPaid: true } : doc))
    );
  };

  const subscribe = () => {
    setIsSubscribed(true);
    localStorage.setItem('campus_subscription_status', 'active');
  };

  const getDocumentById = (id: string) => {
    return documents.find(doc => doc.id === id);
  };

  return (
    <DocumentsContext.Provider value={{ documents, addDocument, markAsPaid, getDocumentById, isSubscribed, subscribe }}>
      {children}
    </DocumentsContext.Provider>
  );
};
