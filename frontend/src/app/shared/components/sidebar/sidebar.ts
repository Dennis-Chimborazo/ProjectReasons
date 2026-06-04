import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { SidebarClasses } from './sidebar.classes';
import { MenuItem } from '../../../shared/constants/menu-items';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './sidebar.html',
})
export class Sidebar {
  @Input() open = false;
  @Input() menuItems: MenuItem[] = [];

  @Output() closeSidebar = new EventEmitter<void>();
  @Output() itemClick = new EventEmitter<MenuItem>();

  theme = SidebarClasses;

  constructor(private readonly router: Router) {}

  close(): void {
    this.closeSidebar.emit();
  }

  onItemSelect(item: MenuItem): void {
    this.close();

    if (item.route === 'logout') {
      this.itemClick.emit(item);
      return;
    }

    this.router.navigate([item.route]);
  }

  goToLogin(): void {
    this.close();
    this.router.navigate(['/login']);
  }
}