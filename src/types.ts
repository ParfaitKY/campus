export interface Document {
  id: string;
  title: string;
  type: 'Licence' | 'Master' | 'Doctorat' | 'BTS' | 'Rapport de stage' | string;
  author: string;
  supervisor?: string;
  university: string;
  country: string;
  academicYear: string;
  defenseDate?: string;
  abstract: string;
  keywords: string[];
  coverImage: string;
  price: number;
  isPaid: boolean;
  fileUrl?: string;
}

export type DocumentType = 'Licence' | 'Master' | 'Doctorat' | 'BTS' | 'Rapport de stage';
