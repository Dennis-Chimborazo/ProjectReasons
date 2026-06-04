import { Component, EventEmitter, Input, OnInit, OnChanges, OnDestroy, Output, SimpleChanges, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CustomModal } from '../../../../shared/components/modal/modal';
import { Input as CustomInput } from '../../../../shared/ui/input/input';
import { Button as CustomButton } from '../../../../shared/ui/button/button';
import { Label } from '../../../../shared/ui/label/label';
import { Textarea as CustomTextarea } from '../../../../shared/ui/text-area/text-area';
import { MemberAdminService } from '../member-admin.service';
import { Member, CreateMemberRequest, UpdateMemberRequest, NetworkLink } from '../member-admin.interfaces';
import { ProjectsFormClasses } from '../../admin-project/projects-form/projects-form.classes';
import { buildImagePath } from '../../../../core/utils/buildPathImage.utils';
import { NotificationService } from '../../../../core/services/notification/notification.service';
import { ConfirmService } from '../../../../core/services/confirm/confirm.service';

@Component({
  selector: 'app-member-form',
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
  templateUrl: './member-form.html',
})
export class MemberForm implements OnInit, OnChanges, OnDestroy {
  @Input() isOpen = false;
  @Input() memberToEdit: Member | null = null;

  @Output() close = new EventEmitter<void>();
  @Output() savedSuccess = new EventEmitter<void>();

  theme = ProjectsFormClasses;
  memberForm!: FormGroup;

  selectedFile: File | null = null;
  imagePreviewUrl: string | null = null;

  isSubmitting = false;
  backendErrors: Record<string, string> = {};

  private readonly toast = inject(NotificationService);
  private readonly confirm = inject(ConfirmService);

  constructor(
    private readonly fb: FormBuilder,
    private readonly memberService: MemberAdminService
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.loadFormData();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (!this.memberForm) return;
    if (changes['isOpen'] || changes['memberToEdit']) {
      if (this.isOpen) this.loadFormData();
    }
  }

  ngOnDestroy(): void {
    this.clearBlobPreview();
  }

  private initForm(): void {
    // Mantenemos una validación flexible para el ORCID (requerido), pero quitamos regex pesados
    this.memberForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      lastname: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      orcid_link: ['', [Validators.required]],
      position: ['', [Validators.required, Validators.minLength(3)]],
      biography: ['', [Validators.required, Validators.minLength(10)]],
      
      // 🟢 Redes sociales completamente limpias (Aceptan cualquier string o link libremente)
      facebook: [''],
      linkedin: [''],
      instagram: [''],
      telegram: ['']
    });
  }

  private loadFormData(): void {
    this.clearErrors();
    this.isSubmitting = false;
    this.selectedFile = null;
    this.clearBlobPreview();

    if (this.memberToEdit) {
      const fbLink = this.findNetworkUrl('Facebook');
      const liLink = this.findNetworkUrl('Linkedin');
      const igLink = this.findNetworkUrl('Instagram');
      const tgLink = this.findNetworkUrl('Telegram');

      this.memberForm.reset({
        name: this.memberToEdit.name ?? '',
        lastname: this.memberToEdit.lastname ?? '',
        email: this.memberToEdit.email ?? '',
        orcid_link: this.memberToEdit.orcid_link ?? '',
        position: this.memberToEdit.position ?? '',
        biography: this.memberToEdit.biography ?? '',
        facebook: fbLink,
        linkedin: liLink,
        instagram: igLink,
        telegram: tgLink
      });

      this.imagePreviewUrl = this.memberToEdit.url_image 
        ? buildImagePath(this.memberToEdit.url_image) 
        : null;
      return;
    }

    this.memberForm.reset({
      name: '',
      lastname: '',
      email: '',
      orcid_link: '',
      position: '',
      biography: '',
      facebook: '',
      linkedin: '',
      instagram: '',
      telegram: ''
    });
    this.imagePreviewUrl = null;
  }

  private findNetworkUrl(name: string): string {
    if (!this.memberToEdit?.networkLinks) return '';
    const found = this.memberToEdit.networkLinks.find(
      lnk => lnk.name_network.toLowerCase() === name.toLowerCase()
    );
    return found ? found.url_link : '';
  }

  private buildNetworkLinksPayload(): NetworkLink[] {
    const raw = this.memberForm.getRawValue();
    const networks: NetworkLink[] = [];

    // Solo se agregan al payload si el usuario escribió algo real (quitando espacios vacíos)
    if (raw.facebook?.trim()) networks.push({ name_network: 'Facebook', url_link: raw.facebook.trim() });
    if (raw.linkedin?.trim()) networks.push({ name_network: 'Linkedin', url_link: raw.linkedin.trim() });
    if (raw.instagram?.trim()) networks.push({ name_network: 'Instagram', url_link: raw.instagram.trim() });
    if (raw.telegram?.trim()) networks.push({ name_network: 'Telegram', url_link: raw.telegram.trim() });

    return networks;
  }

  async onSubmit(): Promise<void> {
    if (this.memberForm.invalid) {
      this.memberForm.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    this.clearErrors();

    const formValue = this.memberForm.getRawValue();
    const networkLinksArray = this.buildNetworkLinksPayload();

    const payloadBase = {
      name: formValue.name,
      lastname: formValue.lastname,
      email: formValue.email,
      orcid_link: formValue.orcid_link,
      position: formValue.position,
      biography: formValue.biography,
      networkLinks: JSON.stringify(networkLinksArray)
    };

    if (this.memberToEdit) {
      const confirmed = await this.confirm.ask({
        title: '¿Actualizar Miembro?',
        message: '¿Está seguro de que desea guardar los cambios de este miembro de equipo?',
        btnOkText: 'Sí, actualizar',
        btnCancelText: 'Cancelar'
      });

      if (!confirmed) {
        this.isSubmitting = false;
        return;
      }

      this.memberService
        .update(this.memberToEdit.id, payloadBase as UpdateMemberRequest, this.selectedFile)
        .subscribe({
          next: () => {
            this.isSubmitting = false;
            this.toast.success('El miembro del equipo ha sido actualizado.');
            this.savedSuccess.emit();
            this.handleClose();
          },
          error: (err) => this.handleSubmitError(err)
        });
      return;
    }

    this.memberService
      .create(payloadBase as CreateMemberRequest, this.selectedFile)
      .subscribe({
        next: () => {
          this.isSubmitting = false;
          this.toast.success('Miembro registrado exitosamente.');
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
    if (file.size > maxSizeMb * 1024 * 1024) {
      this.toast.error(`La imagen de perfil no debe superar los ${maxSizeMb}MB.`);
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
          this.memberForm.get(e.field)?.setErrors({ backend: true });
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