import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiServiceAdmin } from '../../../core/services/api/api-service-admin.service';

import {
  Information,
  InformationAdminResponse,
  CreateInformationRequest,
  UpdateInformationRequest,
  UpdateInformationResponse,
  DeleteInformationResponse
} from './home-page.interfaces';

@Injectable({
  providedIn: 'root'
})
export class InformationAdminService {
  private readonly endpoint = 'information';

  constructor(private readonly apiAdmin: ApiServiceAdmin) {}

  getAllAdmin(
    page: number = 1,
    limit: number = 5,
    search: string = '',
    is_active: string = ''
  ): Observable<InformationAdminResponse> {
    return this.apiAdmin.get<InformationAdminResponse>(
      `${this.endpoint}/admin/all`,
      undefined,
      { page, limit, search, is_active }
    );
  }

  getById(id: string | number): Observable<Information> {
    return this.apiAdmin.get<Information>(
      this.endpoint,
      id
    );
  }

  create(
    data: CreateInformationRequest,
    file?: File | null
  ): Observable<Information> {
    const files = file
      ? { image: file }
      : undefined;

    return this.apiAdmin.postFile<Information>(
      this.endpoint,
      data,
      files
    );
  }

  update(
    id: string | number,
    data: UpdateInformationRequest,
    file?: File | null
  ): Observable<UpdateInformationResponse> {
    const files = file
      ? { image: file }
      : undefined;

    return this.apiAdmin.patchFile<UpdateInformationResponse>(
      this.endpoint,
      id,
      data,
      files
    );
  }

  delete(id: string | number): Observable<DeleteInformationResponse> {
    return this.apiAdmin.delete<DeleteInformationResponse>(
      this.endpoint,
      id
    );
  }

  toggleStatus(id: string | number): Observable<UpdateInformationResponse> {
    return this.apiAdmin.patch<UpdateInformationResponse>(
      `${this.endpoint}/toggle`,
      id,
      {}
    );
  }
}