export interface SpecificObjective {
  id: string;
  description: string;
  is_active: boolean;
  createdAt: string;
  updatedAt: string;
  informationId: string;
}

export interface ResearchLine {
  id: string;
  title: string;
  description: string;
  is_active: boolean;
  createdAt: string;
  updatedAt: string;
  informationId: string;
}

export interface GroupInformation {
  id: string;
  description: string;
  general_objective: string;
  domain: string;
  url_image: string;
  is_active: boolean;
  createdAt: string;
  updatedAt: string;
  specificObjectives: SpecificObjective[];
  researchLines: ResearchLine[];
}

export interface PublicInformationResponse {
  totalItems: number;
  totalPages: number;
  currentPage: number;
  informations: GroupInformation[];
}