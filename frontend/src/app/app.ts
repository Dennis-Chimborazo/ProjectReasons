import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ConfirmModalComponent } from './core/services/confirm/confirm-modal.component';
import { ToastContainerComponent } from './core/services/notification/toast-container.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ToastContainerComponent, ConfirmModalComponent],
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('frontend');
}
