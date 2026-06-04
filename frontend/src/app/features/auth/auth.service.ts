import { Injectable, signal } from '@angular/core';
import { Observable, tap, catchError, of } from 'rxjs';
import { Router } from '@angular/router';

import { ApiService } from '../../core/services/api/api-service.service';
import { ApiServiceAdmin } from '../../core/services/api/api-service-admin.service';

interface UserProfile {
  id: string;
  user: string;
  createdAt: string;
  updatedAt: string;
}

interface LoginResponse {
  message: string;
  user: UserProfile;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly publicEndpoint = 'users/login';
  private readonly logoutEndpoint = 'users/logout';
  private readonly adminEndpoint = 'users/update-password';

  isAuthenticated = signal<boolean>(this.checkLoginStatus());

  constructor(
    private readonly apiService: ApiService,
    private readonly apiServiceAdmin: ApiServiceAdmin,
    private readonly router: Router
  ) {}

  private checkLoginStatus(): boolean {
    return typeof window !== 'undefined'
      && localStorage.getItem('user_profile') !== null;
  }

  setSession(user: UserProfile): void {
    localStorage.setItem('user_profile', JSON.stringify(user));
    this.isAuthenticated.set(true);
  }

  clearSession(): void {
    localStorage.removeItem('user_profile');
    sessionStorage.clear();

    this.isAuthenticated.set(false);
  }

  login(data: { user: string; pass: string }): Observable<LoginResponse> {

    return this.apiServiceAdmin
      .post<LoginResponse>(this.publicEndpoint, data)
      .pipe(
        tap((response) => {
          this.setSession(response.user);
        })
      );
  }

  logout(): void {
    this.apiServiceAdmin
      .post<{ message: string }>(this.logoutEndpoint, {})
      .pipe(
        catchError((err) => {
          console.error('❌ Error cerrando sesión en backend:', err);

          // Aunque el backend falle, igual limpiamos el frontend.
          return of(null);
        })
      )
      .subscribe(() => {
        this.clearSession();
        this.router.navigate(['/reasons/home-page']);
      });
  }

  updatePassword(id: string | number, data: any) {
    return this.apiServiceAdmin.patch(this.adminEndpoint, id, data);
  }
}