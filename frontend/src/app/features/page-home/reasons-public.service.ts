import { Injectable } from '@angular/core';
import { ApiService } from '../../core/services/api/api-service.service'; // Ajusta la ruta a tu ApiService
import { Observable } from 'rxjs';
import { PublicInformationResponse } from './reasons-public.interface';

@Injectable({
  providedIn: 'root'
})
export class ReasonsPublicService {
  // Inyectamos tu ApiService base para reutilizar toda la lógica de URLs y HttpClient
  constructor(private readonly api: ApiService) {}

  getPublicInformation(): Observable<PublicInformationResponse> {
    // Apuntamos limpiamente al endpoint público usando el GET heredado
    return this.api.get<PublicInformationResponse>('information/public');
  }
}