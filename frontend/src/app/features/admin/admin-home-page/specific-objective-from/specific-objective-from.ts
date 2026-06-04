import { Component, EventEmitter, Input, OnInit, OnChanges, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { CustomModal } from '../../../../shared/components/modal/modal';
import { Button } from '../../../../shared/ui/button/button';
import { Textarea } from '../../../../shared/ui/text-area/text-area';

import { SpecificObjectiveAdminService } from '../specific-objective-admin.service';
import { SpecificObjective } from '../home-page.interfaces';
import { ProjectsFormClasses } from '../../admin-project/projects-form/projects-form.classes';

import { NotificationService } from '../../../../core/services/notification/notification.service';

@Component({
  selector: 'app-specific-objective-from',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, CustomModal, Button, Textarea],
  templateUrl: './specific-objective-from.html',
})
export class SpecificObjectiveFrom implements OnInit, OnChanges {
  @Input() isOpen = false;
  @Input() informationId?: string = '';
  @Input() objectiveToEdit: SpecificObjective | null = null;
  @Output() close = new EventEmitter<void>();
  @Output() savedSuccess = new EventEmitter<void>();

  theme = ProjectsFormClasses;
  objectiveForm!: FormGroup;
  isSubmitting = false;

  private fb = inject(FormBuilder);
  private objectiveService = inject(SpecificObjectiveAdminService);
  private toast = inject(NotificationService);

  ngOnInit(): void {
    this.objectiveForm = this.fb.group({
      description: ['', [Validators.required, Validators.minLength(5)]]
    });
    this.loadData();
  }

  ngOnChanges(): void {
    if (this.objectiveForm && this.isOpen) this.loadData();
  }

  loadData(): void {
    this.objectiveForm.reset({ description: this.objectiveToEdit?.description ?? '' });
  }

  onSubmit(): void {
    if (this.objectiveForm.invalid) return;
    this.isSubmitting = true;

    const payload = {
      description: this.objectiveForm.value.description,
      informationId: this.informationId
    };

    const request = this.objectiveToEdit
      ? this.objectiveService.update(this.objectiveToEdit.id, { description: payload.description })
      : this.objectiveService.create(payload);

    request.subscribe({
      next: () => {
        this.toast.success('Objetivo específico procesado.');
        this.savedSuccess.emit();
        this.close.emit();
      },
      error: () => { this.isSubmitting = false; this.toast.error('Error al guardar objetivo.'); }
    });
  }
}