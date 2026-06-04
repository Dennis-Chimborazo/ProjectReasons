import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiServiceAdmin } from '../../../core/services/api/api-service-admin.service';
import {
  ContactMessage,
  ContactAdminResponse,
  UpdateContactStatusRequest,
  UpdateContactResponse
} from './contact-admin.interfaces';

@Injectable({
  providedIn: 'root'
})
export class ContactAdminService {
  private readonly endpoint = 'contacts';

  constructor(private readonly apiAdmin: ApiServiceAdmin) {}

  getAllAdmin(
    page: number = 1,
    limit: number = 10,
    search: string = '',
    status: string = ''
  ): Observable<ContactAdminResponse> {
    return this.apiAdmin.get<ContactAdminResponse>(
      `${this.endpoint}/admin/all`,
      undefined,
      { page, limit, search, status }
    );
  }

  getById(id: string | number): Observable<ContactMessage> {
    return this.apiAdmin.get<ContactMessage>(
      this.endpoint,
      id
    );
  }

  updateStatus(
    id: string | number,
    data: UpdateContactStatusRequest
  ): Observable<ContactMessage> {
    return this.apiAdmin.patch<ContactMessage>(
      this.endpoint,
      id,
      data
    );
  }

  toggleStatus(id: string | number): Observable<ContactMessage> {
    return this.apiAdmin.patch<ContactMessage>(
      `${this.endpoint}/toggle`,
      id,
      {}
    );
  }
}