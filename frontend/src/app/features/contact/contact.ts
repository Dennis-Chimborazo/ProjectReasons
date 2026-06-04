import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { ContactPublicService } from './contact-public.service';
import { ContactClasses } from './contact.classes';
import { NotificationService } from '../../core/services/notification/notification.service'; // O el servicio de alertas/toasts que tengas

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contact.html',
})
export class Contact {
  private readonly fb = inject(FormBuilder);
  private readonly contactService = inject(ContactPublicService);
  private readonly toast = inject(NotificationService);

  // Exponer clases de diseño a la vista
  styles = ContactClasses;

  // Formulario Reactivo
  contactForm: FormGroup;
  isSubmitting = signal(false);

  constructor() {
    this.contactForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      messages: ['', [Validators.required, Validators.minLength(5)]]
    });
  }

  onSubmit(): void {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    this.isSubmitting.set(true);

    this.contactService.sendContactMessage(this.contactForm.value).subscribe({
      next: (res) => {
        this.toast.success(res.message || 'Tu mensaje ha sido enviado con éxito.');
        this.contactForm.reset();
        this.isSubmitting.set(false);
      },
      error: (err) => {
        console.error('❌ Error enviando formulario de contacto:', err);
        this.toast.error('Ocurrió un error al enviar el mensaje. Por favor, inténtelo de nuevo.');
        this.isSubmitting.set(false);
      }
    });
  }

  // Helpers rápidos para verificar errores en template
  isInvalid(fieldName: string): boolean {
    const control = this.contactForm.get(fieldName);
    return !!(control && control.touched && control.invalid);
  }
}