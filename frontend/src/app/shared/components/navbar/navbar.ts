import { Component, signal, OnInit, inject } from '@angular/core';
import { Router, RouterModule, NavigationEnd, Event } from '@angular/router';
import { filter } from 'rxjs/operators';

import { Sidebar } from '../sidebar/sidebar';
import { NavbarClasses } from './navbar.classes';

import { MENU_ITEMS, MenuItem } from '../../../shared/constants/menu-items';
import { AuthService } from '../../../features/auth/auth.service'; 

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [
    Sidebar,
    RouterModule
  ],
  templateUrl: './navbar.html',
})
export class Navbar implements OnInit {
  theme = NavbarClasses;
  sidebarOpen = signal(false);
  
  // 🟢 Ahora es un Signal reactivo inicializado por defecto
  activeRoute = signal<string>('Inicio');

  menuItems: MenuItem[] = MENU_ITEMS;

  constructor(
    private readonly router: Router,
    private readonly authService: AuthService
  ) {}

  ngOnInit(): void {
    // 🟢 Escucha automática de la ruta actual al cambiar de vista
    this.router.events.pipe(
      filter((event: Event): event is NavigationEnd => event instanceof NavigationEnd)
    ).subscribe((event: NavigationEnd) => {
      this.updateActiveRoute(event.urlAfterRedirects);
    });
  }

private updateActiveRoute(url: string): void {
    const currentUrl = url.split('?')[0]; // Ignoramos parámetros query (?search=...)
    const currentItem = this.menuItems.find(item => {
      const itemRoute = item.route.startsWith('/') ? item.route : `/${item.route}`;
      const normalizedCurrent = currentUrl.startsWith('/') ? currentUrl : `/${currentUrl}`;
      
      return normalizedCurrent === itemRoute;
    });

    if (currentItem) {
      this.activeRoute.set(currentItem.label);
    } else {
      // RESPALDO: Si estás en la raíz del sitio, forzar que se pinte 'Inicio'
      if (currentUrl === '/' || currentUrl === '') {
        const homeItem = this.menuItems.find(item => item.label === 'Inicio');
        if (homeItem) this.activeRoute.set(homeItem.label);
      }
    }
  }

  openSidebar(): void { this.sidebarOpen.set(true); }
  closeSidebar(): void { this.sidebarOpen.set(false); }

  handleMenuAction(item: MenuItem): void {
    this.closeSidebar();
    if (item.route === 'logout') {
      this.logout();
    } else {
      this.router.navigate([item.route]);
    }
  }

  logout(): void {
    this.authService.clearSession();
    this.router.navigate(['/login']);
  }

  /**
   * Evalúa de forma reactiva invocando al Signal con paréntesis ()
   */
  isActive(label: string): boolean {
    return this.activeRoute() === label;
  }

  goToLogin(): void {
  this.router.navigate(['/login']);
}
}