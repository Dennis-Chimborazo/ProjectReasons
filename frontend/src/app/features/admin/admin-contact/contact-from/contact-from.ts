import {
  Component,
  EventEmitter,
  Input,
  OnInit,
  OnChanges,
  Output,
  SimpleChanges,
  inject
} from '@angular/core';

import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { CustomModal } from '../../../../shared/components/modal/modal';
import { Button } from '../../../../shared/ui/button/button';
import {
  CustomSelect,
  SelectOption
} from '../../../../shared/components/select/select';
import { Textarea as CustomTextarea } from '../../../../shared/ui/text-area/text-area';
import { Label } from '../../../../shared/ui/label/label';

import { ContactAdminService } from '../contact-admin.service';
import {
  ContactMessage,
  UpdateContactStatusRequest
} from '../contact-admin.interfaces';

import { NotificationService } from '../../../../core/services/notification/notification.service';

@Component({
  selector: 'app-contact-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    CustomModal,
    Button,
    CustomSelect,
    CustomTextarea,
    Label
  ],
  templateUrl: './contact-from.html',
})
export class ContactForm implements OnInit, OnChanges {
  @Input() isOpen = false;
  @Input() messageToReview: ContactMessage | null = null;

  @Output() close = new EventEmitter<void>();
  @Output() savedSuccess = new EventEmitter<void>();

  contactForm!: FormGroup;
  isSubmitting = false;

  statusOptions: SelectOption[] = [
    { value: 'pendiente', label: 'Pendiente' },
    { value: 'leído', label: 'Leído' },
    { value: 'respondido', label: 'Respondido' }
  ];

  private readonly toast = inject(NotificationService);
  private readonly contactService = inject(ContactAdminService);

  constructor(
    private readonly fb: FormBuilder
  ) {}

  get isReadOnly(): boolean {
    return this.messageToReview?.status === 'respondido';
  }

  ngOnInit(): void {
    this.initForm();
    this.listenStatusChanges();
    this.loadMessageData();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (!this.contactForm) return;

    if (changes['isOpen'] || changes['messageToReview']) {
      if (this.isOpen) {
        this.loadMessageData();
      }
    }
  }

  private initForm(): void {
    this.contactForm = this.fb.group({
      status: ['leído', [Validators.required]],
      response: ['']
    });
  }

  private listenStatusChanges(): void {
    this.contactForm.get('status')?.valueChanges.subscribe((status) => {
      const responseControl = this.contactForm.get('response');

      if (status === 'respondido') {
        responseControl?.setValidators([
          Validators.required,
          Validators.minLength(5)
        ]);
      } else {
        responseControl?.clearValidators();
      }

      responseControl?.updateValueAndValidity();
    });
  }

  private loadMessageData(): void {
    this.isSubmitting = false;

    if (!this.messageToReview) {
      this.contactForm.reset({
        status: 'leído',
        response: ''
      });

      this.contactForm.enable();
      return;
    }

    this.contactForm.reset({
      status: this.messageToReview.status || 'leído',
      response: this.messageToReview.response || ''
    });

    if (this.isReadOnly) {
      this.contactForm.disable();
    } else {
      this.contactForm.enable();
    }
  }

  onStatusChange(status: string): void {
    if (this.isReadOnly) return;

    this.contactForm.get('status')?.setValue(status);
    this.contactForm.get('status')?.markAsTouched();
  }

  getResponseError(): string {
    const responseControl = this.contactForm?.get('response');
    const status = this.contactForm?.get('status')?.value;

    if (!responseControl?.touched || !responseControl.invalid) {
      return '';
    }

    if (status === 'respondido' && responseControl.hasError('required')) {
      return 'Si marcas el estado como Respondido, debes ingresar una respuesta.';
    }

    if (status === 'respondido' && responseControl.hasError('minlength')) {
      return 'La respuesta debe tener mínimo 5 caracteres.';
    }

    return '';
  }

  onSubmit(): void {
    if (this.isReadOnly) {
      return;
    }

    if (this.contactForm.invalid || !this.messageToReview) {
      this.contactForm.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;

    const formValue = this.contactForm.getRawValue();

    const payload: UpdateContactStatusRequest = {
      status: formValue.status,
      response: this.buildResponseValue(formValue.status, formValue.response)
    };

    this.contactService
      .updateStatus(this.messageToReview.id, payload)
      .subscribe({
        next: () => {
          this.isSubmitting = false;
          this.toast.success('El estado del mensaje se actualizó correctamente.');
          this.savedSuccess.emit();
          this.handleClose();
        },

        error: (err) => {
          this.isSubmitting = false;
          console.error('❌ Error guardando cambio de estado:', err);
          this.toast.error('No se pudo guardar la gestión del mensaje.');
        }
      });
  }

  private buildResponseValue(status: string, response: string): string | null {
    const cleanResponse = response?.trim();

    if (status === 'respondido') {
      return cleanResponse;
    }

    return cleanResponse ? cleanResponse : null;
  }

  handleClose(): void {
    if (this.isSubmitting) return;

    this.close.emit();
  }
}