import { Component, OnInit, inject, signal,computed } from '@angular/core';
import { CommonModule } from '@angular/common';

import { InformationAdminService } from '../information-admin.service';
import { Information, SpecificObjective, ResearchLine } from '../home-page.interfaces';

import { InformationFrom } from '../information-from/information-from';
import { SpecificObjectiveFrom } from '../specific-objective-from/specific-objective-from';
import { ResearchLinesFrom } from '../research-lines-from/research-lines-from';

import { ProjectContentClasses } from '../../../admin/admin-project/project-content/project-content.classes';
import { Button } from '../../../../shared/ui/button/button';
import { Table } from '../../../../shared/components/table/table';
import { TableColumn } from '../../../../shared/components/table/table.classes';
import { ConfirmService } from '../../../../core/services/confirm/confirm.service';

import { SpecificObjectiveAdminService } from '../specific-objective-admin.service';
import { ResearchLineAdminService } from '../research-line-admin.service';

@Component({
  selector: 'app-home-page-content',
  standalone: true,
  imports: [
    CommonModule,
    Button,
    Table,
    InformationFrom,
    SpecificObjectiveFrom,
    ResearchLinesFrom
  ],
  templateUrl: './home-page-content.html',
})
export class HomePageContent implements OnInit {
  private readonly infoService = inject(InformationAdminService);
  private readonly objectiveService = inject(SpecificObjectiveAdminService);
  private readonly lineService = inject(ResearchLineAdminService);
  private readonly confirm = inject(ConfirmService);
  theme = ProjectContentClasses;

  // --- CONFIGURACIÓN DE TABLAS ---
  infoColumns: TableColumn[] = [
    { key: 'domain', label: 'Dominio Académico' },
    { key: 'description', label: 'Descripción Institucional' },
    { key: 'general_objective', label: 'Objetivo General' },
    { key: 'is_active', label: 'Estado' },
    { key: 'actions', label: 'Acciones', align: 'right' }
  ];

  objectiveColumns: TableColumn[] = [
    { key: 'index', label: '#' },
    { key: 'description', label: 'Descripción del Objetivo Específico' },
    { key: 'is_active', label: 'Estado' },
    { key: 'actions', label: 'Acciones', align: 'right' }
  ];

  lineColumns: TableColumn[] = [
    { key: 'index', label: '#' },
    { key: 'title', label: 'Línea de Investigación' },
    { key: 'description', label: 'Enfoque / Descripción' },
    { key: 'is_active', label: 'Estado' },
    { key: 'actions', label: 'Acciones', align: 'right' }
  ];

  // --- SIGNALS DE ESTADO ---
  currentInformation = signal<Information | null>(null);
  objectives = signal<SpecificObjective[]>([]);
  researchLines = signal<ResearchLine[]>([]);
  isLoading = signal(false);

  // Modales Modulares
  activeModal = signal<'none' | 'info' | 'objective' | 'line'>('none');
  
  // Guardado temporal de registros seleccionados para edición
  selectedInfo = signal<Information | null>(null);
  selectedObjective = signal<SpecificObjective | null>(null);
  selectedLine = signal<ResearchLine | null>(null);
  infoDataArray = computed<Information[]>(() => {
    const info = this.currentInformation();
    return info ? [info] : [];
  });
  ngOnInit(): void {
    this.refreshAllData();
  }

  refreshAllData(): void {
    this.isLoading.set(true);
    // Traemos el primer registro del bloque informativo (generalmente se gestiona uno solo global para la landing)
    this.infoService.getAllAdmin(1, 1).subscribe({
      next: (res) => {
        if (res.informations && res.informations.length > 0) {
          const mainInfo = res.informations[0];
          this.currentInformation.set(mainInfo);
          this.objectives.set(mainInfo.specificObjectives ?? []);
          this.researchLines.set(mainInfo.researchLines ?? []);
        } else {
          this.currentInformation.set(null);
          this.objectives.set([]);
          this.researchLines.set([]);
        }
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('❌ Error cargando página de inicio:', err);
        this.isLoading.set(false);
      }
    });
  }

  // --- CONTROL DE ACCIONES: INFORMACIÓN ---
  openInfoModal(info: Information | null = null): void {
    this.selectedInfo.set(info);
    this.activeModal.set('info');
  }

  async toggleInfoStatus(info: Information): Promise<void> {
    const confirmed = await this.confirm.ask({
      title: '¿Cambiar estado del bloque?',
      message: '¿Desea cambiar la visibilidad de la información institucional en la página de inicio?',
      btnOkText: 'Sí, cambiar', btnCancelText: 'Cancelar'
    });
    if (confirmed) {
      this.infoService.toggleStatus(info.id).subscribe(() => this.refreshAllData());
    }
  }

  // --- CONTROL DE ACCIONES: OBJETIVOS ---
  openObjectiveModal(obj: SpecificObjective | null = null): void {
    this.selectedObjective.set(obj);
    this.activeModal.set('objective');
  }

  async toggleObjectiveStatus(obj: SpecificObjective): Promise<void> {
    const confirmed = await this.confirm.ask({
      title: '¿Modificar Estado?',
      message: '¿Desea cambiar el estado de este objetivo específico?',
      btnOkText: 'Sí, cambiar', btnCancelText: 'Cancelar'
    });
    if (confirmed) {
      this.objectiveService.toggleStatus(obj.id).subscribe(() => this.refreshAllData());
    }
  }

  // --- CONTROL DE ACCIONES: LÍNEAS DE INVESTIGACIÓN ---
  openLineModal(line: ResearchLine | null = null): void {
    this.selectedLine.set(line);
    this.activeModal.set('line');
  }

  async toggleLineStatus(line: ResearchLine): Promise<void> {
    const confirmed = await this.confirm.ask({
      title: '¿Modificar Estado?',
      message: '¿Desea cambiar el estado de esta línea de investigación?',
      btnOkText: 'Sí, cambiar', btnCancelText: 'Cancelar'
    });
    if (confirmed) {
      this.lineService.toggleStatus(line.id).subscribe(() => this.refreshAllData());
    }
  }

  closeModal(): void {
    this.activeModal.set('none');
    this.selectedInfo.set(null);
    this.selectedObjective.set(null);
    this.selectedLine.set(null);
  }
}