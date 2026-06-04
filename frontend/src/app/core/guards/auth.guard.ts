import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../../features/auth/auth.service';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // 1. Verificación rápida en el Frontend: ¿Existe registro de sesión?
  if (authService.isAuthenticated()) {
    return true; // Permite el acceso a la ruta /admin
  }

  // 2. Si no existe o se borró, redirige a la página pública
  console.warn('Acceso denegado: Sesión inválida. Redirigiendo a /home...');
  router.navigate(['/home']);
  return false;
};