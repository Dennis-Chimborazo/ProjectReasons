export interface Project {
  id: string;
  title: string;
  members: string;
  description: string;
  objetives: string;
  results: string;
  is_active: boolean;
  url_image: string;
  createdAt: string;
  updatedAt: string;
}

export interface ProjectPublicResponse {
  totalItems: number;
  totalPages: number;
  currentPage: number;
  projects: Project[];
}