import { Injectable, signal } from '@angular/core';

export type ToastType = 'success' | 'error' | 'info' | 'warning';

export interface Toast {
  id: number;
  message: string;
  type: ToastType;
  visible: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private readonly duration = 3000;
  private readonly exitDuration = 350;

  toasts = signal<Toast[]>([]);

  private timeoutId: ReturnType<typeof setTimeout> | null = null;

  show(message: string, type: ToastType = 'info'): void {
    this.clearTimer();

    const toast: Toast = {
      id: Date.now(),
      message,
      type,
      visible: true
    };

    this.toasts.set([toast]);

    this.timeoutId = setTimeout(() => {
      this.hide();
    }, this.duration);
  }

  success(message: string): void {
    this.show(message, 'success');
  }

  error(message: string): void {
    this.show(message, 'error');
  }

  info(message: string): void {
    this.show(message, 'info');
  }

  warning(message: string): void {
    this.show(message, 'warning');
  }

  hide(): void {
    const currentToast = this.toasts()[0];

    if (!currentToast) {
      return;
    }

    this.toasts.set([
      {
        ...currentToast,
        visible: false
      }
    ]);

    setTimeout(() => {
      this.toasts.set([]);
    }, this.exitDuration);
  }

  private clearTimer(): void {
    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
      this.timeoutId = null;
    }
  }
}