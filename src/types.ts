export interface Doctor {
  id: string;
  fullName: string;
  position: string;
  specialization: 'Хирургия' | 'Психология' | 'Кардиология' | 'Наркология' | 'Неврология' | 'Терапия';
  image: string;
  experienceYears: number;
  degree?: string;
  category?: string;
  price?: string;
  rating?: number;
  reviewsCount?: number;
  education?: string[];
  description?: string;
  availableDays?: string[];
}

export interface ConsultationForm {
  name: string;
  phone: string;
  specialty?: string;
  doctorName?: string;
  date?: string;
  time?: string;
  comment?: string;
}

export interface NavCategory {
  id: string;
  title: string;
  hasDropdown?: boolean;
  subItems?: string[];
}
