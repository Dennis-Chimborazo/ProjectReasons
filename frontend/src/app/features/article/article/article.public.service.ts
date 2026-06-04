import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../../../core/services/api/api-service.service'; 
import { Article, ArticlePublicResponse } from './article.interface';

@Injectable({
  providedIn: 'root'
})
export class ArticlePublicService {
  private readonly endpoint = 'articles/public';

  constructor(private readonly api: ApiService) {}

  /**
   * Obtiene la lista de artículos públicos con paginación y filtros
   * Retorna: totalItems, totalPages, currentPage y el array de [articles]
   */
  getAllPublic(
    page: number = 1,
    limit: number = 10,
    search: string = ''
  ): Observable<ArticlePublicResponse> {
    
    // Tu ApiService limpiará los parámetros vacíos automáticamente
    return this.api.get<ArticlePublicResponse>(
      this.endpoint, 
      undefined, 
      { page, limit, search }
    );
  }

  /**
   * Obtiene un artículo público específico por su ID
   * Endpoint final: GET /articles/public/:id
   */
  getById(id: string | number): Observable<Article> {
    return this.api.get<Article>(
      this.endpoint,
      id
    );
  }
}