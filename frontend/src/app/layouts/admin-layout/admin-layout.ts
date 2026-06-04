import { Component, inject, signal } from '@angular/core';
import { Router, RouterModule, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';
import { filter } from 'rxjs';

import { AdminLayoutClasses } from './admin-layout.classes';
import { SidebarAdmin } from '../../shared/components/sidebar-admin/sidebar-admin';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [CommonModule, RouterModule, SidebarAdmin],
  templateUrl: './admin-layout.html',
})
export class AdminLayout {
  theme = AdminLayoutClasses;

  private readonly router = inject(Router);

  isDashboardRoot = signal<boolean>(this.checkDashboardRoot(this.router.url));

  constructor() {
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {
        this.isDashboardRoot.set(this.checkDashboardRoot(event.urlAfterRedirects));
      });
  }

  private checkDashboardRoot(url: string): boolean {
    const currentUrl = url.split('?')[0].split('#')[0];

    return currentUrl === '/admin-panel' || currentUrl === '/admin-panel/';
  }
}