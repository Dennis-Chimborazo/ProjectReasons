export interface Article {
  id: string;
  title: string;
  members: string;
  summary: string;
  appointment: string;
  url_image?: string;
  is_active: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface ArticleAdminResponse {
  totalItems: number;
  totalPages: number;
  currentPage: number;
  articles: Article[];
}

export interface CreateArticleRequest {
  title: string;
  members: string;
  summary: string;
  appointment: string;
  is_active?: boolean;
}

export interface UpdateArticleRequest {
  title?: string;
  members?: string;
  summary?: string;
  appointment?: string;
  is_active?: boolean;
}

export interface UpdateArticleResponse {
  message: string;
  article: Article;
}

export interface DeleteArticleResponse {
  message: string;
}