import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ConfirmService, ConfirmOptions } from './confirm.service';
import { CustomModal } from '../../../shared/components/modal/modal';
import { Button } from '../../../shared/ui/button/button';
import { ConfirmModalClasses } from './confirm-modal.classes';

@Component({
  selector: 'app-confirm-modal',
  standalone: true,
  imports: [CommonModule, CustomModal, Button],
  templateUrl: './confirm-modal.html',
})
export class ConfirmModalComponent {
  confirmService = inject(ConfirmService);
  theme = ConfirmModalClasses;

  getIcon(type?: ConfirmOptions['type']): string {
    const icons: Record<NonNullable<ConfirmOptions['type']>, string> = {
      danger: '!',
      warning: '!',
      info: 'i',
      success: '✓'
    };

    return icons[type ?? 'warning'];
  }

  getIconClass(type?: ConfirmOptions['type']): string {
    const styles: Record<NonNullable<ConfirmOptions['type']>, string> = {
      danger: 'bg-[var(--color-error)] text-white',
      warning: 'bg-[var(--color-warning)] text-white',
      info: 'bg-[var(--color-info)] text-white',
      success: 'bg-[var(--color-success)] text-white'
    };

    return styles[type ?? 'warning'];
  }

  confirm(): void {
    this.confirmService.close(true);
  }

  cancel(): void {
    this.confirmService.close(false);
  }
}