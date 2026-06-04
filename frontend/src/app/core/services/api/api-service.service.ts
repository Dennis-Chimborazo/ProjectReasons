import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  protected readonly baseUrl = environment.URL_BASE;

  constructor(protected readonly http: HttpClient) {
  }

  // Helper para construir las URLs limpiamente
  protected buildUrl(endpoint: string, id?: string | number): string {
    const cleanEndpoint = endpoint.startsWith('/') ? endpoint.substring(1) : endpoint;
    return id !== undefined && id !== null
      ? `${this.baseUrl}/${cleanEndpoint}/${id}`
      : `${this.baseUrl}/${cleanEndpoint}`;
  }

  // Helper para formatear Query Params
  protected buildParams(params?: Record<string, any>): HttpParams {
    let httpParams = new HttpParams();
    if (!params) return httpParams;

    Object.keys(params).forEach((key) => {
      const value = params[key];
      if (value !== null && value !== undefined && value !== '') {
        httpParams = httpParams.set(key, value);
      }
    });
    return httpParams;
  }

  // GET público
  get<T>(endpoint: string, id?: string | number, params?: Record<string, any>): Observable<T> {
    return this.http.get<T>(this.buildUrl(endpoint, id), {
      params: this.buildParams(params)
    });
  }

  // POST público
  post<T>(endpoint: string, data: any): Observable<T> {
    return this.http.post<T>(this.buildUrl(endpoint), data);
  }
}