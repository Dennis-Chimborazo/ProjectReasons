import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../../../core/services/api/api-service.service'; // Ajusta la ruta a tu ApiService base

import { Member, MemberPublicResponse } from './member.interface';

@Injectable({
  providedIn: 'root'
})
export class MemberPublicService {
  private readonly endpoint = 'members/public';

  constructor(private readonly api: ApiService) {}

  /**
   * Obtiene la nómina de investigadores de 10 en 10 bajo scroll dinámico
   */
  getAllPublic(page: number = 1, limit: number = 10): Observable<MemberPublicResponse> {
    return this.api.get<MemberPublicResponse>(
      this.endpoint,
      undefined,
      { page, limit }
    );
  }

  /**
   * Obtiene el perfil de un investigador por su ID único
   */
  getById(id: string): Observable<Member> {
    return this.api.get<Member>(
      this.endpoint,
      id
    );
  }
}