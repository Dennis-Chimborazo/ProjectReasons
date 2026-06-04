import {
  Component,
  EventEmitter,
  Input,
  OnInit,
  OnChanges,
  OnDestroy,
  Output,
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
import { Input as CustomInput } from '../../../../shared/ui/input/input';
import { Button as CustomButton } from '../../../../shared/ui/button/button';
import { Textarea as CustomTextarea } from '../../../../shared/ui/text-area/text-area';
import { Label } from '../../../../shared/ui/label/label';

import { InformationAdminService } from '../information-admin.service';

import {
  Information,
  CreateInformationRequest,
  UpdateInformationRequest
} from '../home-page.interfaces';

import { ProjectsFormClasses } from '../../../admin/admin-project/projects-form/projects-form.classes';
import { NotificationService } from '../../../../core/services/notification/notification.service';

@Component({
  selector: 'app-information-from',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    CustomModal,
    CustomInput,
    CustomButton,
    CustomTextarea,
    Label
  ],
  templateUrl: './information-from.html',
})
export class InformationFrom implements OnInit, OnChanges, OnDestroy {
  @Input() isOpen = false;
  @Input() infoToEdit: Information | null = null;

  @Output() close = new EventEmitter<void>();
  @Output() savedSuccess = new EventEmitter<void>();

  theme = ProjectsFormClasses;

  infoForm!: FormGroup;
  isSubmitting = false;

  selectedFile: File | null = null;
  imagePreviewUrl: string | null = null;

  backendErrors: Record<string, string> = {};

  private readonly fb = inject(FormBuilder);
  private readonly infoService = inject(InformationAdminService);
  private readonly toast = inject(NotificationService);

  ngOnInit(): void {
    this.initForm();
    this.loadData();
  }

  ngOnChanges(): void {
    if (this.infoForm && this.isOpen) {
      this.loadData();
    }
  }

  ngOnDestroy(): void {
    this.clearBlobPreview();
  }

  private initForm(): void {
    this.infoForm = this.fb.group({
      domain: ['', [Validators.required, Validators.minLength(3)]],
      description: ['', [Validators.required, Validators.minLength(10)]],
      general_objective: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  loadData(): void {
    this.clearErrors();
    this.isSubmitting = false;
    this.selectedFile = null;
    this.clearBlobPreview();

    if (this.infoToEdit) {
      this.infoForm.reset({
        domain: this.infoToEdit.domain ?? '',
        description: this.infoToEdit.description ?? '',
        general_objective: this.infoToEdit.general_objective ?? ''
      });

      this.imagePreviewUrl = this.infoToEdit.url_image ?? null;
      return;
    }

    this.infoForm.reset({
      domain: '',
      description: '',
      general_objective: ''
    });

    this.imagePreviewUrl = null;
  }

  onSubmit(): void {
    if (this.infoForm.invalid) {
      this.infoForm.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    this.clearErrors();

    const values = this.infoForm.getRawValue();

    if (this.infoToEdit) {
      const updatePayload: UpdateInformationRequest = {
        domain: values.domain,
        description: values.description,
        general_objective: values.general_objective
      };

      this.infoService
        .update(this.infoToEdit.id, updatePayload, this.selectedFile)
        .subscribe({
          next: () => {
            this.isSubmitting = false;
            this.toast.success('Información principal actualizada.');
            this.savedSuccess.emit();
          },
          error: (err) => {
            this.handleSubmitError(err);
          }
        });

      return;
    }

    const createPayload: CreateInformationRequest = {
      domain: values.domain,
      description: values.description,
      general_objective: values.general_objective
    };

    this.infoService
      .create(createPayload, this.selectedFile)
      .subscribe({
        next: () => {
          this.isSubmitting = false;
          this.toast.success('Información principal guardada.');
          this.savedSuccess.emit();
        },
        error: (err) => {
          this.handleSubmitError(err);
        }
      });
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;

    if (!input.files || input.files.length === 0) {
      return;
    }

    const file = input.files[0];

    if (!file.type.startsWith('image/')) {
      this.toast.warning('Solo se permiten archivos de imagen.');
      input.value = '';
      return;
    }

    const maxSizeMb = 5;
    const maxSizeBytes = maxSizeMb * 1024 * 1024;

    if (file.size > maxSizeBytes) {
      this.toast.warning(`La imagen no debe superar los ${maxSizeMb}MB.`);
      input.value = '';
      return;
    }

    this.selectedFile = file;

    this.clearBlobPreview();
    this.imagePreviewUrl = URL.createObjectURL(file);

    input.value = '';
  }

  removeImage(): void {
    this.selectedFile = null;
    this.clearBlobPreview();
    this.imagePreviewUrl = null;
  }

  handleClose(): void {
    if (this.isSubmitting) {
      return;
    }

    this.clearErrors();
    this.close.emit();
  }

  clearErrors(): void {
    this.backendErrors = {};
  }

  private handleSubmitError(err: any): void {
    this.isSubmitting = false;

    console.error('❌ Error procesando información:', err);

    const serverError = err.error;

    if (serverError?.validationErrors) {
      serverError.validationErrors.forEach(
        (e: { field: string; message: string }) => {
          this.backendErrors[e.field] = e.message;
          this.infoForm.get(e.field)?.setErrors({ backend: true });
        }
      );

      this.toast.error('Revisa los campos del formulario.');
      return;
    }

    this.toast.error('Error procesando solicitud.');
  }

  private clearBlobPreview(): void {
    if (this.imagePreviewUrl?.startsWith('blob:')) {
      URL.revokeObjectURL(this.imagePreviewUrl);
    }
  }
}