import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../../core/services/api/api-service.service'; // Ajusta la ruta a tu ApiService público
import { ContactSendMessage, ContactPublicResponse } from './contact.interfaces';

@Injectable({
  providedIn: 'root'
})
export class ContactPublicService {
  private readonly api = inject(ApiService);
  private readonly endpoint = 'contacts'; // Se acopla a tu contactRouter.post('/')

  sendContactMessage(data: ContactSendMessage): Observable<ContactPublicResponse> {
    return this.api.post<ContactPublicResponse>(this.endpoint, data);
  }
}