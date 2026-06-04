import { Injectable, Injector } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

import { ApiService } from './api-service.service';
import { AuthService } from '../../../features/auth/auth.service';

@Injectable({
  providedIn: 'root'
})
export class ApiServiceAdmin extends ApiService {

  private readonly adminOptions = {
    withCredentials: true
  };

  constructor(
    http: HttpClient,
    private readonly router: Router,
    private readonly injector: Injector
  ) {
    super(http);
  }

  private handleAdminError<T>(endpoint?: string) {
    return catchError<T, Observable<never>>((err) => {
      const isLoginRequest = endpoint?.includes('users/login');

      if (!isLoginRequest && (err.status === 401 || err.status === 403)) {
        console.warn('Sesión expirada o inválida detectada globalmente.');

        const authService = this.injector.get(AuthService);

        authService.clearSession();
        this.router.navigate(['/home']);
      }

      return throwError(() => err);
    });
  }

  override get<T>(
    endpoint: string,
    id?: string | number,
    params?: Record<string, any>
  ): Observable<T> {
    return this.http.get<T>(this.buildUrl(endpoint, id), {
      ...this.adminOptions,
      params: this.buildParams(params)
    }).pipe(
      this.handleAdminError<T>(endpoint)
    );
  }

  override post<T>(
    endpoint: string,
    data: any
  ): Observable<T> {
    return this.http.post<T>(
      this.buildUrl(endpoint),
      data,
      this.adminOptions
    ).pipe(
      this.handleAdminError<T>(endpoint)
    );
  }

  put<T>(
    endpoint: string,
    id: string | number,
    data: any
  ): Observable<T> {
    return this.http.put<T>(
      this.buildUrl(endpoint, id),
      data,
      this.adminOptions
    ).pipe(
      this.handleAdminError<T>(endpoint)
    );
  }

  patch<T>(
    endpoint: string,
    id: string | number,
    data: any
  ): Observable<T> {
    return this.http.patch<T>(
      this.buildUrl(endpoint, id),
      data,
      this.adminOptions
    ).pipe(
      this.handleAdminError<T>(endpoint)
    );
  }

  delete<T>(
    endpoint: string,
    id: string | number
  ): Observable<T> {
    return this.http.delete<T>(
      this.buildUrl(endpoint, id),
      this.adminOptions
    ).pipe(
      this.handleAdminError<T>(endpoint)
    );
  }

  postFile<T>(
    endpoint: string,
    data: Record<string, any>,
    files?: Record<string, File | File[]>
  ): Observable<T> {
    const formData = this.buildFormData(data, files);

    return this.http.post<T>(
      this.buildUrl(endpoint),
      formData,
      this.adminOptions
    ).pipe(
      this.handleAdminError<T>(endpoint)
    );
  }

  patchFile<T>(
    endpoint: string,
    id: string | number,
    data: Record<string, any>,
    files?: Record<string, File | File[]>
  ): Observable<T> {
    const formData = this.buildFormData(data, files);

    return this.http.patch<T>(
      this.buildUrl(endpoint, id),
      formData,
      this.adminOptions
    ).pipe(
      this.handleAdminError<T>(endpoint)
    );
  }

  private buildFormData(
    data: Record<string, any>,
    files?: Record<string, File | File[]>
  ): FormData {
    const formData = new FormData();

    Object.keys(data).forEach((key) => {
      const value = data[key];

      if (value !== null && value !== undefined) {
        formData.append(key, value);
      }
    });

    if (files) {
      Object.keys(files).forEach((key) => {
        const fileValue = files[key];

        if (Array.isArray(fileValue)) {
          fileValue.forEach((file) => {
            formData.append(key, file);
          });
        } else {
          formData.append(key, fileValue);
        }
      });
    }

    return formData;
  }
}