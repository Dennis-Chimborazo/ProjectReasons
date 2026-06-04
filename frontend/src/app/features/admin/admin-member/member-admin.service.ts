import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiServiceAdmin } from '../../../core/services/api/api-service-admin.service';
import {
  Member,
  MemberAdminResponse,
  CreateMemberRequest,
  UpdateMemberRequest,
  UpdateMemberResponse,
  DeleteMemberResponse
} from './member-admin.interfaces';

@Injectable({
  providedIn: 'root'
})
export class MemberAdminService {
  private readonly endpoint = 'members';

  constructor(private readonly apiAdmin: ApiServiceAdmin) {}

  getAllAdmin(
    page: number = 1,
    limit: number = 10,
    search: string = '',
    is_active: string = ''
  ): Observable<MemberAdminResponse> {
    return this.apiAdmin.get<MemberAdminResponse>(
      `${this.endpoint}/admin/all`,
      undefined,
      { page, limit, search, is_active }
    );
  }

  getById(id: string | number): Observable<Member> {
    return this.apiAdmin.get<Member>(
      this.endpoint,
      id
    );
  }

  create(
    data: CreateMemberRequest,
    file?: File | null
  ): Observable<Member> {
    const files = file ? { image: file } : undefined;
    return this.apiAdmin.postFile<Member>(
      this.endpoint,
      data,
      files
    );
  }

  update(
    id: string | number,
    data: UpdateMemberRequest,
    file?: File | null
  ): Observable<UpdateMemberResponse> {
    const files = file ? { image: file } : undefined;
    return this.apiAdmin.patchFile<UpdateMemberResponse>(
      this.endpoint,
      id,
      data,
      files
    );
  }

  delete(id: string | number): Observable<DeleteMemberResponse> {
    return this.apiAdmin.delete<DeleteMemberResponse>(
      this.endpoint,
      id
    );
  }

  toggleStatus(id: string | number): Observable<UpdateMemberResponse> {
    return this.apiAdmin.patch<UpdateMemberResponse>(
      `${this.endpoint}/toggle`,
      id,
      {}
    );
  }
}