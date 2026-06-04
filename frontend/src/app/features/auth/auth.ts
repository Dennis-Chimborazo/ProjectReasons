import { Component, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { Input } from '../../shared/ui/input/input';
import { Label } from '../../shared/ui/label/label';
import { Button } from '../../shared/ui/button/button';
import { Spam } from '../../shared/ui/spam/spam';

import { AuthClasses } from './auth.classes';
import { AuthService } from './auth.service';

@Component({
  selector: 'app-auth',
  imports: [
    FormsModule,
    Input,
    Label,
    Button,
    Spam
  ],
  templateUrl: './auth.html',
})
export class Auth {

  theme = AuthClasses;

  email = '';
  password = '';

  emailError = '';
  passwordError = '';
  formError = '';

  loading = false;

  constructor(
    private readonly authService: AuthService,
    private readonly cdr: ChangeDetectorRef,
    private readonly router: Router
  ) {}

  login(): void {
    this.clearErrors();

    if (!this.validateForm()) {
      return;
    }

    const data = {
      user: this.email.trim(),
      pass: this.password.trim()
    };

    this.loading = true;

    this.authService.login(data).subscribe({
      next: (res) => {
        this.loading = false;

        this.authService.setSession(res.user);

        this.cdr.detectChanges();
        this.router.navigate(['/admin-panel']);
      },

      error: (err) => {
        this.loading = false;

        this.handleBackendError(err);

        this.cdr.detectChanges();
      }
    });
  }

  private validateForm(): boolean {
    let isValid = true;

    if (!this.email.trim()) {
      this.emailError = 'El correo es obligatorio';
      isValid = false;
    }

    if (!this.password.trim()) {
      this.passwordError = 'La contraseña es obligatoria';
      isValid = false;
    }

    return isValid;
  }

  private handleBackendError(err: any): void {
    const backendError = err?.error;

    const field = backendError?.field;
    const message = backendError?.error || 'Error de conexión con el servidor.';

    switch (field) {
      case 'user':
      case 'email':
      case 'correo':
        this.emailError = message;
        break;

      case 'pass':
      case 'password':
      case 'contraseña':
        this.passwordError = message;
        break;

      case 'form':
      case 'server':
      default:
        this.formError = message;
        break;
    }
  }

  private clearErrors(): void {
    this.emailError = '';
    this.passwordError = '';
    this.formError = '';
  }
}