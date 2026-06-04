export interface Project {
  id: string;
  title: string;
  members: string;
  description: string;
  objetives: string;
  results: string;
  url_image?: string;
  is_active: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface ProjectAdminResponse {
  totalItems: number;
  totalPages: number;
  currentPage: number;
  projects: Project[];
}

export interface CreateProjectRequest {
  title: string;
  members: string;
  description: string;
  objetives: string;
  results: string;
  is_active?: boolean;
}

export interface UpdateProjectRequest {
  title?: string;
  members?: string;
  description?: string;
  objetives?: string;
  results?: string;
  is_active?: boolean;
}

export interface UpdateProjectResponse {
  message: string;
  project: Project;
}

export interface DeleteProjectResponse {
  message: string;
}