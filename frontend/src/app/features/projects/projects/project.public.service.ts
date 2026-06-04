import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../../../core/services/api/api-service.service'; // Ajusta la ruta a tu ApiService base
import { Project, ProjectPublicResponse } from './project.interface';

@Injectable({
  providedIn: 'root'
})
export class ProjectPublicService {
  private readonly endpoint = 'projects/public';

  constructor(private readonly api: ApiService) {}

  /**
   * Obtiene los proyectos activos paginados de 10 en 10
   */
  getAllPublic(page: number = 1, limit: number = 10): Observable<ProjectPublicResponse> {
    return this.api.get<ProjectPublicResponse>(
      this.endpoint,
      undefined,
      { page, limit }
    );
  }

  /**
   * Obtiene un proyecto específico por ID
   */
  getById(id: string): Observable<Project> {
    return this.api.get<Project>(
      this.endpoint,
      id
    );
  }
}