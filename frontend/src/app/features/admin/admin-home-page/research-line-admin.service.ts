import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiServiceAdmin } from '../../../core/services/api/api-service-admin.service';
import { ResearchLine } from './home-page.interfaces';

@Injectable({
  providedIn: 'root'
})
export class ResearchLineAdminService {
  private readonly endpoint = 'research-lines';

  constructor(private readonly apiAdmin: ApiServiceAdmin) {}

  create(data: Partial<ResearchLine>): Observable<ResearchLine> {
    return this.apiAdmin.post<ResearchLine>(this.endpoint, data);
  }

  update(id: string, data: Partial<ResearchLine>): Observable<ResearchLine> {
    return this.apiAdmin.patch<ResearchLine>(this.endpoint, id, data);
  }

  toggleStatus(id: string): Observable<ResearchLine> {
    return this.apiAdmin.patch<ResearchLine>(`${this.endpoint}/toggle`, id, {});
  }
}