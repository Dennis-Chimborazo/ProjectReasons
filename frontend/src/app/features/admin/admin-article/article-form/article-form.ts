import { Component, EventEmitter, Input, OnInit, OnChanges, OnDestroy, Output, SimpleChanges, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { CustomModal } from '../../../../shared/components/modal/modal';
import { Input as CustomInput } from '../../../../shared/ui/input/input';
import { Button as CustomButton } from '../../../../shared/ui/button/button';
import { Label } from '../../../../shared/ui/label/label';
import { Textarea } from '../../../../shared/ui/text-area/text-area';

import { ArticleAdminService } from '../article-admin.service';
import { Article, CreateArticleRequest, UpdateArticleRequest } from '../article-admin.interfaces';
import { ProjectsFormClasses } from '../../admin-project/projects-form/projects-form.classes'; // Reutilizando tus clases
import { buildImagePath } from '../../../../core/utils/buildPathImage.utils';
import { NotificationService } from '../../../../core/services/notification/notification.service';
import { ConfirmService } from '../../../../core/services/confirm/confirm.service';

@Component({
  selector: 'app-article-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    CustomModal,
    CustomInput,
    CustomButton,
    Textarea,
    Label
  ],
  templateUrl: './article-form.html',
})
export class ArticleForm implements OnInit, OnChanges, OnDestroy {
  @Input() isOpen = false;
  @Input() articleToEdit: Article | null = null;

  @Output() close = new EventEmitter<void>();
  @Output() savedSuccess = new EventEmitter<void>();

  theme = ProjectsFormClasses;
  articleForm!: FormGroup;

  selectedFile: File | null = null;
  imagePreviewUrl: string | null = null;

  isSubmitting = false;
  backendErrors: Record<string, string> = {};

  private readonly toast = inject(NotificationService);
  private readonly confirm = inject(ConfirmService);

  constructor(
    private readonly fb: FormBuilder,
    private readonly articleService: ArticleAdminService
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.loadFormData();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (!this.articleForm) return;
    if (changes['isOpen'] || changes['articleToEdit']) {
      if (this.isOpen) this.loadFormData();
    }
  }

  ngOnDestroy(): void {
    this.clearBlobPreview();
  }

  private initForm(): void {
    this.articleForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      members: ['', [Validators.required, Validators.minLength(5)]],
      summary: ['', [Validators.required, Validators.minLength(10)]],
      appointment: ['', [Validators.required]]
    });
  }

  private loadFormData(): void {
    this.clearErrors();
    this.isSubmitting = false;
    this.selectedFile = null;
    this.clearBlobPreview();

    if (this.articleToEdit) {
      this.articleForm.reset({
        title: this.articleToEdit.title ?? '',
        members: this.articleToEdit.members ?? '',
        summary: this.articleToEdit.summary ?? '',
        appointment: this.articleToEdit.appointment ?? ''
      });

      this.imagePreviewUrl = this.articleToEdit.url_image 
        ? buildImagePath(this.articleToEdit.url_image) 
        : null;
      return;
    }

    this.articleForm.reset({
      title: '',
      members: '',
      summary: '',
      appointment: ''
    });
    this.imagePreviewUrl = null;
  }

  async onSubmit(): Promise<void> {
    if (this.articleForm.invalid) {
      this.articleForm.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    this.clearErrors();

    const formValue = this.articleForm.getRawValue();

    if (this.articleToEdit) {
      const confirmed = await this.confirm.ask({
        title: '¿Actualizar Artículo?',
        message: '¿Está seguro de que desea guardar los cambios realizados en este artículo?',
        btnOkText: 'Sí, actualizar',
        btnCancelText: 'Cancelar'
      });

      if (!confirmed) {
        this.isSubmitting = false;
        return;
      }

      const updatePayload: UpdateArticleRequest = {
        title: formValue.title,
        members: formValue.members,
        summary: formValue.summary,
        appointment: formValue.appointment
      };

      this.articleService
        .update(this.articleToEdit.id, updatePayload, this.selectedFile)
        .subscribe({
          next: () => {
            this.isSubmitting = false;
            this.toast.success('El artículo ha sido actualizado con éxito.');
            this.savedSuccess.emit();
            this.handleClose();
          },
          error: (err) => this.handleSubmitError(err)
        });
      return;
    }

    const createPayload: CreateArticleRequest = {
      title: formValue.title,
      members: formValue.members,
      summary: formValue.summary,
      appointment: formValue.appointment
    };

    this.articleService
      .create(createPayload, this.selectedFile)
      .subscribe({
        next: () => {
          this.isSubmitting = false;
          this.toast.success('El artículo ha sido registrado correctamente.');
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
          this.articleForm.get(e.field)?.setErrors({ backend: true });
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