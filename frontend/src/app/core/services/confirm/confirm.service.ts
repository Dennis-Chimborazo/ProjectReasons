import { Injectable, signal } from '@angular/core';

export interface ConfirmOptions {
  title: string;
  message: string;
  btnOkText?: string;
  btnCancelText?: string;
  type?: 'danger' | 'warning' | 'info' | 'success';
  resolve?: (value: boolean) => void;
}

@Injectable({
  providedIn: 'root'
})
export class ConfirmService {
  config = signal<ConfirmOptions | null>(null);

  ask(options: {
    title: string;
    message: string;
    btnOkText?: string;
    btnCancelText?: string;
    type?: 'danger' | 'warning' | 'info' | 'success';
  }): Promise<boolean> {
    return new Promise<boolean>((resolve) => {
      this.config.set({
        title: options.title,
        message: options.message,
        btnOkText: options.btnOkText ?? 'Confirmar',
        btnCancelText: options.btnCancelText ?? 'Cancelar',
        type: options.type ?? 'warning',
        resolve
      });
    });
  }

  close(result: boolean): void {
    const current = this.config();

    if (current?.resolve) {
      current.resolve(result);
    }

    this.config.set(null);
  }
}