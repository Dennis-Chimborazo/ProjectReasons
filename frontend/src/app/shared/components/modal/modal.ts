import {
  Component,
  Input,
  Output,
  EventEmitter,
  HostListener
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { ModalClasses } from './modal.classes';

type ModalSize =
  | 'sm'
  | 'md'
  | 'lg'
  | 'xl'
  | '2xl'
  | '3xl'
  | 'full'
  | 'auto';

@Component({
  selector: 'app-modal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './modal.html'
})
export class CustomModal {
  theme = ModalClasses;

  @Input() isOpen = false;
  @Input() title = 'Información';

  @Input() size: ModalSize = 'md';

  /**
   * Permite controlar el tamaño manualmente.
   * Ejemplo:
   * sizeClass="w-[96vw] max-w-7xl"
   */
  @Input() sizeClass = '';

  @Output() close = new EventEmitter<void>();

  private readonly sizeMap: Record<ModalSize, string> = {
    sm: 'w-full max-w-md',
    md: 'w-full max-w-xl',
    lg: 'w-full max-w-2xl',
    xl: 'w-full max-w-4xl',
    '2xl': 'w-full max-w-5xl',
    '3xl': 'w-[96vw] max-w-7xl',
    full: 'w-[96vw] max-w-[96vw]',
    auto: 'w-auto min-w-[420px] max-w-[96vw]'
  };

  get modalClass(): string {
    const finalSizeClass = this.sizeClass.trim()
      ? this.sizeClass
      : this.sizeMap[this.size];

    return `${this.theme.contentWrapper} ${finalSizeClass}`;
  }

  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    if (this.isOpen) {
      this.closeModal();
    }
  }

  closeModal(): void {
    this.close.emit();
  }

  stopProp(event: Event): void {
    event.stopPropagation();
  }
}