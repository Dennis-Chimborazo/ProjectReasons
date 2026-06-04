import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiServiceAdmin } from '../../../core/services/api/api-service-admin.service';
import { SpecificObjective } from './home-page.interfaces';

@Injectable({
  providedIn: 'root'
})
export class SpecificObjectiveAdminService {
  private readonly endpoint = 'specific-objectives';

  constructor(private readonly apiAdmin: ApiServiceAdmin) {}

  create(data: Partial<SpecificObjective>): Observable<SpecificObjective> {
    return this.apiAdmin.post<SpecificObjective>(this.endpoint, data);
  }

  update(id: string, data: Partial<SpecificObjective>): Observable<SpecificObjective> {
    return this.apiAdmin.patch<SpecificObjective>(this.endpoint, id, data);
  }

  toggleStatus(id: string): Observable<SpecificObjective> {
    return this.apiAdmin.patch<SpecificObjective>(`${this.endpoint}/toggle`, id, {});
  }
}