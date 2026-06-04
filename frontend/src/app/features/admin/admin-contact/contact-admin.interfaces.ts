export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  messages: string; // Mapeado directamente a tu columna del backend
  status: 'pendiente' | 'leído' | 'respondido';
  response: string | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface ContactAdminResponse {
  totalItems: number;
  totalPages: number;
  currentPage: number;
  messages: ContactMessage[];
}

export interface UpdateContactStatusRequest {
  status: 'pendiente' | 'leído' | 'respondido';
  response?: string | null;
}

export interface UpdateContactResponse {
  message: string;
  contact: ContactMessage;
}