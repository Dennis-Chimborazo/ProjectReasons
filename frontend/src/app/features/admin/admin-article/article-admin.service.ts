import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiServiceAdmin } from '../../../core/services/api/api-service-admin.service';
import {
  Article,
  ArticleAdminResponse,
  CreateArticleRequest,
  UpdateArticleRequest,
  UpdateArticleResponse,
  DeleteArticleResponse
} from './article-admin.interfaces';

@Injectable({
  providedIn: 'root'
})
export class ArticleAdminService {
  private readonly endpoint = 'articles';

  constructor(private readonly apiAdmin: ApiServiceAdmin) {}

  getAllAdmin(
    page: number = 1,
    limit: number = 10,
    search: string = '',
    is_active: string = ''
  ): Observable<ArticleAdminResponse> {
    return this.apiAdmin.get<ArticleAdminResponse>(
      `${this.endpoint}/admin/all`,
      undefined,
      { page, limit, search, is_active }
    );
  }

  getById(id: string | number): Observable<Article> {
    return this.apiAdmin.get<Article>(
      this.endpoint,
      id
    );
  }

  create(
    data: CreateArticleRequest,
    file?: File | null
  ): Observable<Article> {
    const files = file ? { image: file } : undefined;
    return this.apiAdmin.postFile<Article>(
      this.endpoint,
      data,
      files
    );
  }

  update(
    id: string | number,
    data: UpdateArticleRequest,
    file?: File | null
  ): Observable<UpdateArticleResponse> {
    const files = file ? { image: file } : undefined;
    // Envía la petición PATCH con el archivo según tus rutas del router backend
    return this.apiAdmin.patchFile<UpdateArticleResponse>(
      this.endpoint,
      id,
      data,
      files
    );
  }

  delete(id: string | number): Observable<DeleteArticleResponse> {
    return this.apiAdmin.delete<DeleteArticleResponse>(
      this.endpoint,
      id
    );
  }

  toggleStatus(id: string | number): Observable<UpdateArticleResponse> {
    // Apunta a /articles/toggle/:id basándonos en tu: articleRouter.patch('/toggle/:id', ...)
    return this.apiAdmin.patch<UpdateArticleResponse>(
      `${this.endpoint}/toggle`,
      id,
      {}
    );
  }
}