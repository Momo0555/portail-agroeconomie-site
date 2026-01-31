
export enum FileType {
  COURS = 'Cours',
  TD = 'TD',
  TP = 'TP',
  EXAMEN = 'Examen',
  CORRIGE = 'Corrigé',
  AUTRE = 'Autre'
}

export enum DocType {
  MEMOIRE = 'Mémoire',
  LIVRE = 'Livre',
  DOCUMENT = 'Document'
}

export enum OfferType {
  STAGE = 'Stage',
  CDI = 'CDI',
  CDD = 'CDD',
  ALTERNANCE = 'Alternance',
  AUTRE = 'Autre'
}

export interface CourseFile {
  id: string;
  title: string;
  description?: string;
  author?: string;
  year: number;
  type: FileType;
  fileUrl: string;
  createdAt: string;
}

export interface Course {
  id: string;
  name: string;
  files: CourseFile[];
}

export interface LibraryDoc {
  id: string;
  title: string;
  author: string;
  year: number;
  type: DocType;
  description: string;
  imageUrl?: string;
  fileUrl: string;
  createdAt: string;
}

export interface Student {
  id: string;
  lastName: string;
  firstName: string;
  promotion: string;
  email: string;
  phone?: string;
  whatsapp?: string;
  jobTitle?: string;
  company?: string;
  photoUrl?: string;
  isPresident?: boolean;
}

export interface Offer {
  id: string;
  title: string;
  company: string;
  type: OfferType;
  location: string;
  description: string;
  deadline?: string;
  contactEmail?: string;
  applyUrl?: string;
  fileUrl?: string;
  createdAt: string;
  postedBy?: string;
}

export interface AppConfig {
  promotionStartYear: number;
  promotionEndYear: number;
  autoUpdateEndYear: boolean;
}

export interface AppData {
  courses: Course[];
  library: LibraryDoc[];
  directory: Student[];
  offers: Offer[];
  config: AppConfig;
}
