import { Component, EventEmitter, Input, OnInit, OnChanges, OnDestroy, Output, SimpleChanges, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { CustomModal } from '../../../../shared/components/modal/modal';
import { Input as CustomInput } from '../../../../shared/ui/input/input';
import { Button as CustomButton } from '../../../../shared/ui/button/button';
import { Label } from '../../../../shared/ui/label/label';

// 🚀 NUEVA IMPORTACIÓN: Tu textarea reutilizable
import { Textarea } from '../../../../shared/ui/text-area/text-area'; // Ajusta la ruta exacta

import { ProjectAdminService } from '../project-admin.service';
import { Project, CreateProjectRequest, UpdateProjectRequest } from '../project-admin.interfaces';
import { ProjectsFormClasses } from './projects-form.classes';
import { buildImagePath } from '../../../../core/utils/buildPathImage.utils';
import { NotificationService } from '../../../../core/services/notification/notification.service';
import { ConfirmService } from '../../../../core/services/confirm/confirm.service';

@Component({
  selector: 'app-projects-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    CustomModal,
    CustomInput,
    CustomButton,
    Textarea, // 🚀 Añadido aquí
    Label
  ],
  templateUrl: './projects-form.html',
})
export class ProjectsForm implements OnInit, OnChanges, OnDestroy {
  @Input() isOpen = false;
  @Input() projectToEdit: Project | null = null;

  @Output() close = new EventEmitter<void>();
  @Output() savedSuccess = new EventEmitter<void>();

  theme = ProjectsFormClasses;
  projectForm!: FormGroup;

  selectedFile: File | null = null;
  imagePreviewUrl: string | null = null;

  isSubmitting = false;
  backendErrors: Record<string, string> = {};

  private readonly toast = inject(NotificationService);
  private readonly confirm = inject(ConfirmService);

  constructor(
    private readonly fb: FormBuilder,
    private readonly projectService: ProjectAdminService
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.loadFormData();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (!this.projectForm) return;
    if (changes['isOpen'] || changes['projectToEdit']) {
      if (this.isOpen) this.loadFormData();
    }
  }

  ngOnDestroy(): void {
    this.clearBlobPreview();
  }

  private initForm(): void {
    this.projectForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      members: ['', [Validators.required, Validators.minLength(5)]],
      description: ['', [Validators.required, Validators.minLength(10)]],
      objetives: ['', [Validators.required]],
      results: ['', [Validators.required]]
    });
  }

  private loadFormData(): void {
    this.clearErrors();
    this.isSubmitting = false;
    this.selectedFile = null;
    this.clearBlobPreview();

    if (this.projectToEdit) {
      this.projectForm.reset({
        title: this.projectToEdit.title ?? '',
        members: this.projectToEdit.members ?? '',
        description: this.projectToEdit.description ?? '',
        objetives: this.projectToEdit.objetives ?? '',
        results: this.projectToEdit.results ?? ''
      });

      this.imagePreviewUrl = this.projectToEdit.url_image 
        ? buildImagePath(this.projectToEdit.url_image) 
        : null;
      return;
    }

    this.projectForm.reset({
      title: '',
      members: '',
      description: '',
      objetives: '',
      results: ''
    });
    this.imagePreviewUrl = null;
  }

  async onSubmit(): Promise<void> {
    if (this.projectForm.invalid) {
      this.projectForm.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    this.clearErrors();

    const formValue = this.projectForm.getRawValue();

    if (this.projectToEdit) {
      const confirmed = await this.confirm.ask({
        title: '¿Actualizar Proyecto?',
        message: '¿Está seguro de que desea guardar los cambios realizados en este proyecto?',
        btnOkText: 'Sí, actualizar',
        btnCancelText: 'Cancelar'
      });

      if (!confirmed) {
        this.isSubmitting = false;
        return;
      }

      const updatePayload: UpdateProjectRequest = {
        title: formValue.title,
        members: formValue.members,
        description: formValue.description,
        objetives: formValue.objetives,
        results: formValue.results
      };

      this.projectService
        .update(this.projectToEdit.id, updatePayload, this.selectedFile)
        .subscribe({
          next: () => {
            this.isSubmitting = false;
            this.toast.success('El proyecto ha sido actualizado con éxito.');
            this.savedSuccess.emit();
            this.handleClose();
          },
          error: (err) => this.handleSubmitError(err)
        });
      return;
    }

    const createPayload: CreateProjectRequest = {
      title: formValue.title,
      members: formValue.members,
      description: formValue.description,
      objetives: formValue.objetives,
      results: formValue.results
    };

    this.projectService
      .create(createPayload, this.selectedFile)
      .subscribe({
        next: () => {
          this.isSubmitting = false;
          this.toast.success('El proyecto ha sido registrado correctamente.');
          this.savedSuccess.emit();
          this.handleClose();
        },
        error: (err) => this.handleSubmitError(err)
      });
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (!input.files || input.files.length === 0) return;

    const file = input.files[0];
    if (!file.type.startsWith('image/')) {
      this.toast.error('Solo se permiten archivos de imagen.');
      input.value = '';
      return;
    }

    const maxSizeMb = 5;
    const maxSizeBytes = maxSizeMb * 1024 * 1024;
    if (file.size > maxSizeBytes) {
      this.toast.error(`La imagen no debe superar los ${maxSizeMb}MB.`);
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
    if (this.isSubmitting) return;
    this.clearErrors();
    this.close.emit();
  }

  clearErrors(): void {
    this.backendErrors = {};
  }

  private handleSubmitError(err: any): void {
    this.isSubmitting = false;
    console.error('❌ Error desde el Backend:', err);
    const serverError = err.error;

    if (serverError?.validationErrors) {
      serverError.validationErrors.forEach(
        (e: { field: string; message: string }) => {
          this.backendErrors[e.field] = e.message;
          this.projectForm.get(e.field)?.setErrors({ backend: true });
        }
      );
    } else {
      this.toast.error(serverError?.error || 'Ocurrió un error al procesar el formulario.');
    }
  }

  private clearBlobPreview(): void {
    if (this.imagePreviewUrl?.startsWith('blob:')) {
      URL.revokeObjectURL(this.imagePreviewUrl);
    }
  }
}