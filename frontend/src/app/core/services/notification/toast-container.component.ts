import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NotificationService, ToastType } from './notification.service';
import { ToastContainerClasses } from './toast-container.classes';

@Component({
  selector: 'app-toast-container',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './toast-container.html',
})
export class ToastContainerComponent {
  notificationService = inject(NotificationService);
  theme = ToastContainerClasses;

  getToastTypeClass(type: ToastType): string {
    const styles: Record<ToastType, string> = {
      success: `
        border-[var(--color-success)]
        bg-white/95
        text-[var(--color-text-primary)]
      `,
      error: `
        border-[var(--color-error)]
        bg-white/95
        text-[var(--color-text-primary)]
      `,
      info: `
        border-[var(--color-info)]
        bg-white/95
        text-[var(--color-text-primary)]
      `,
      warning: `
        border-[var(--color-warning)]
        bg-white/95
        text-[var(--color-text-primary)]
      `
    };

    return styles[type] ?? styles['info'];
  }

  getIconClass(type: ToastType): string {
    const styles: Record<ToastType, string> = {
      success: 'bg-[var(--color-success)] text-white',
      error: 'bg-[var(--color-error)] text-white',
      info: 'bg-[var(--color-info)] text-white',
      warning: 'bg-[var(--color-warning)] text-white'
    };

    return styles[type] ?? styles['info'];
  }

  getIcon(type: ToastType): string {
    const icons: Record<ToastType, string> = {
      success: '✓',
      error: '!',
      info: 'i',
      warning: '!'
    };

    return icons[type] ?? icons['info'];
  }

  getTitle(type: ToastType): string {
    const titles: Record<ToastType, string> = {
      success: 'Operación exitosa',
      error: 'Ocurrió un error',
      info: 'Información',
      warning: 'Advertencia'
    };

    return titles[type] ?? titles['info'];
  }
}