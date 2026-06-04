import { Component, EventEmitter, Input, OnInit, OnChanges, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { CustomModal } from '../../../../shared/components/modal/modal';
import { Input as CustomInput } from '../../../../shared/ui/input/input';
import { Button } from '../../../../shared/ui/button/button';
import { Textarea } from '../../../../shared/ui/text-area/text-area';
import { Label } from '../../../../shared/ui/label/label';

import { ResearchLineAdminService } from '../research-line-admin.service';
import { ResearchLine } from '../home-page.interfaces';
import { ProjectsFormClasses } from '../../../admin/admin-project/projects-form/projects-form.classes';

import { NotificationService } from '../../../../core/services/notification/notification.service';

@Component({
  selector: 'app-research-lines-from',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, CustomModal, CustomInput, Button, Textarea, Label],
  templateUrl: './research-lines-from.html',
})
export class ResearchLinesFrom implements OnInit, OnChanges {
  @Input() isOpen = false;
  @Input() informationId?: string = '';
  @Input() lineToEdit: ResearchLine | null = null;
  @Output() close = new EventEmitter<void>();
  @Output() savedSuccess = new EventEmitter<void>();

  theme = ProjectsFormClasses;
  lineForm!: FormGroup;
  isSubmitting = false;

  private fb = inject(FormBuilder);
  private lineService = inject(ResearchLineAdminService);
  private toast = inject(NotificationService);

  ngOnInit(): void {
    this.lineForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      description: ['', [Validators.required, Validators.minLength(10)]]
    });
    this.loadData();
  }

  ngOnChanges(): void {
    if (this.lineForm && this.isOpen) this.loadData();
  }

  loadData(): void {
    if (this.lineToEdit) {
      this.lineForm.reset(this.lineToEdit);
    } else {
      this.lineForm.reset({ title: '', description: '' });
    }
  }

  onSubmit(): void {
    if (this.lineForm.invalid) return;
    this.isSubmitting = true;

    const payload = {
      ...this.lineForm.value,
      informationId: this.informationId
    };

    const request = this.lineToEdit
      ? this.lineService.update(this.lineToEdit.id, this.lineForm.value)
      : this.lineService.create(payload);

    request.subscribe({
      next: () => {
        this.toast.success('Línea de investigación guardada.');
        this.savedSuccess.emit();
        this.close.emit();
      },
      error: () => { this.isSubmitting = false; this.toast.error('Error al guardar la línea.'); }
    });
  }
}