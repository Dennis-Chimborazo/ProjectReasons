import { Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { ApiServiceAdmin } from '../../../core/services/api/api-service-admin.service';

import {
  Project,
  ProjectAdminResponse,
  CreateProjectRequest,
  UpdateProjectRequest,
  UpdateProjectResponse,
  DeleteProjectResponse
} from './project-admin.interfaces';

@Injectable({
  providedIn: 'root'
})
export class ProjectAdminService {
  private readonly endpoint = 'projects';

  constructor(private readonly apiAdmin: ApiServiceAdmin) {}

 getAllAdmin(
  page: number = 1,
  limit: number = 10,
  search: string = '',
  is_active: string = ''
): Observable<ProjectAdminResponse> {
  // Mandamos las queries de forma nativa al ApiServiceAdmin
  return this.apiAdmin.get<ProjectAdminResponse>(
    `${this.endpoint}/admin/all`,
    undefined,
    { page, limit, search, is_active }
  );
}

  getById(id: string | number): Observable<Project> {
    return this.apiAdmin.get<Project>(
      this.endpoint,
      id
    );
  }

  create(
    data: CreateProjectRequest,
    file?: File | null
  ): Observable<Project> {
    const files = file
      ? { image: file }
      : undefined;

    return this.apiAdmin.postFile<Project>(
      this.endpoint,
      data,
      files
    );
  }

  update(
    id: string | number,
    data: UpdateProjectRequest,
    file?: File | null
  ): Observable<UpdateProjectResponse> {
    const files = file
      ? { image: file }
      : undefined;

    return this.apiAdmin.patchFile<UpdateProjectResponse>(
      this.endpoint,
      id,
      data,
      files
    );
  }

  delete(id: string | number): Observable<DeleteProjectResponse> {
    return this.apiAdmin.delete<DeleteProjectResponse>(
      this.endpoint,
      id
    );
  }

  toggleStatus(id: string | number, active: boolean): Observable<UpdateProjectResponse> {
    return this.apiAdmin.patch<UpdateProjectResponse>(
      `${this.endpoint}/toggle`,
      id,
      { active }
    );
  }
}