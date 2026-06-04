export interface Article {
  id: string;
  title: string;
  members: string;
  summary: string;
  appointment: string;
  is_active: boolean;
  url_image: string;
  createdAt: string; // O Date si prefieres transformarlo con un pipe o map
  updatedAt: string;
}

export interface ArticlePublicResponse {
  totalItems: number;
  totalPages: number;
  currentPage: number;
  articles: Article[]; // Coincide exactamente con la lista del JSON
}