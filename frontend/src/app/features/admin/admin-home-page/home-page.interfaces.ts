// --- ENTIDADES ---
export interface SpecificObjective {
  id: string;
  description: string;
  is_active: boolean;
  informationId?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ResearchLine {
  id: string;
  title: string;
  description: string;
  is_active: boolean;
  informationId?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Information {
  id: string;
  description: string;
  general_objective: string;
  domain: string;
  url_image?: string;
  is_active: boolean;
  specificObjectives?: SpecificObjective[];
  researchLines?: ResearchLine[];
  createdAt?: string;
  updatedAt?: string;
}

// --- REQUESTS ---
export interface CreateInformationRequest {
  description: string;
  general_objective: string;
  domain: string;
  is_active?: boolean;
}

export interface UpdateInformationRequest {
  description?: string;
  general_objective?: string;
  domain?: string;
  is_active?: boolean;
}

// --- RESPUESTAS BACKEND ---
export interface InformationAdminResponse {
  totalItems: number;
  totalPages: number;
  currentPage: number;
  informations: Information[];
}

export interface UpdateInformationResponse {
  message: string;
  information: Information;
}

export interface DeleteInformationResponse {
  message: string;
}

export interface SpecificObjectiveAdminResponse {
  totalItems: number;
  totalPages: number;
  currentPage: number;
  specificObjectives: SpecificObjective[];
}

export interface ResearchLineAdminResponse {
  totalItems: number;
  totalPages: number;
  currentPage: number;
  researchLines: ResearchLine[];
}