import { Component, EventEmitter, inject, Output, signal } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

import { SidebarAdminClasses } from './sidebar-admin.classes';
import { MENU_ITEMS_ADMIN, MenuItem } from '../../../shared/constants/menu-items';
import { AuthService } from '../../../features/auth/auth.service';
import { ConfirmService } from '../../../core/services/confirm/confirm.service';

@Component({
  selector: 'app-sidebar-admin',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './sidebar-admin.html',
})
export class SidebarAdmin {
  private readonly authService = inject(AuthService);
  private readonly confirm = inject(ConfirmService);
  
  theme = SidebarAdminClasses;
  
  // Control de estado reactivo para pantallas móviles
  isOpen = signal<boolean>(false);

  menuItems: MenuItem[] = MENU_ITEMS_ADMIN.filter(
    item => item.route !== 'logout'
  );

  logoutItem: MenuItem | undefined = MENU_ITEMS_ADMIN.find(
    item => item.route === 'logout'
  );

  @Output() logoutAction = new EventEmitter<void>();

  toggleSidebar(): void {
    this.isOpen.update(state => !state);
  }

  closeSidebar(): void {
    this.isOpen.set(false);
  }

  async onLogout(): Promise<void> {
    const confirmed = await this.confirm.ask({
      title: '¿Cerrar sesión?',
      message: '¿Está seguro de que desea salir?',
      btnOkText: 'Sí',
      btnCancelText: 'No'
    });

    if (confirmed) {
      this.closeSidebar();
      this.logoutAction.emit();
      this.authService.logout();
    }
  }
}