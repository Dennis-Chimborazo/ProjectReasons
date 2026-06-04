import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { ProjectAdminService } from '../project-admin.service';
import { Project } from '../project-admin.interfaces';
import { ProjectsForm } from '../projects-form/projects-form';

import { ProjectContentClasses } from './project-content.classes';
import { UiClasses } from '../../../../../theme';
import { ConfirmService } from '../../../../core/services/confirm/confirm.service';
import { Button } from '../../../../shared/ui/button/button';

// 🚀 NUEVOS IMPORTS COMPONENTES REUTILIZABLES
import { Table } from '../../../../shared/components/table/table'; // Ajusta la ruta exacta
import { TableColumn } from '../../../../shared/components/table/table.classes';
import { CustomSelect, SelectOption } from '../../../../shared/components/select/select'; // Ajusta la ruta exacta

@Component({
  selector: 'app-project-content',
  standalone: true,
  imports: [
    CommonModule, 
    FormsModule, 
    ProjectsForm, 
    Button, 
    Table, 
    CustomSelect
  ],
  templateUrl: './project-content.html',
})
export class ProjectContent implements OnInit {
  private readonly projectService = inject(ProjectAdminService);
  private readonly confirm = inject(ConfirmService);

  theme = ProjectContentClasses;
  ui = UiClasses;

  // 🚀 Estructura declarativa de columnas para la tabla genérica
  columns: TableColumn[] = [
    { key: 'index', label: '#' },
    { key: 'title', label: 'Título del Proyecto' },
    { key: 'members', label: 'Miembros' },
    { key: 'description', label: 'Descripción' },
    { key: 'is_active', label: 'Estado' },
    { key: 'actions', label: 'Acciones', align: 'right' }
  ];

  // Opciones de mapeo para tu componente app-select
  statusOptions: SelectOption[] = [
    { value: 'true', label: 'Activos' },
    { value: 'false', label: 'Inactivos' }
  ];

  // Signals de Datos puros de Base de Datos
  projects = signal<Project[]>([]);
  totalItems = signal(0);
  totalPages = signal(1);

  // Paginación
  currentPage = signal(1);
  pageSize = signal(10);

  // Filtros reactivos
  search = signal('');
  statusFilter = signal('');

  // Modales
  showProjectModal = signal(false);
  selectedProject = signal<Project | null>(null);
  isLoading = signal(false);

  ngOnInit(): void {
    this.loadProjects();
  }

  // Índices dinámicos calculados a partir de los totales reales del Backend
  startItemIndex = computed(() => {
    if (this.totalItems() === 0 || this.projects().length === 0) return 0;
    return (this.currentPage() - 1) * this.pageSize() + 1;
  });

  endItemIndex = computed(() => {
    if (this.totalItems() === 0 || this.projects().length === 0) return 0;
    return Math.min(this.currentPage() * this.pageSize(), this.totalItems());
  });

  loadProjects(): void {
    this.isLoading.set(true);

    this.projectService
      .getAllAdmin(
        this.currentPage(),
        this.pageSize(),
        this.search(),
        this.statusFilter()
      )
      .subscribe({
        next: (response) => {
          this.projects.set(response.projects ?? []);
          this.totalItems.set(response.totalItems ?? 0);
          this.totalPages.set(response.totalPages ?? 1);
          this.isLoading.set(false);
        },
        error: (err) => {
          console.error('❌ Error cargando proyectos:', err);
          this.projects.set([]);
          this.totalItems.set(0);
          this.totalPages.set(1);
          this.isLoading.set(false);
        }
      });
  }

  onSearchChange(value: string): void {
    this.search.set(value);
    this.currentPage.set(1);
    this.loadProjects();
  }

  onStatusChange(value: any): void {
    this.statusFilter.set(value);
    this.currentPage.set(1);
    this.loadProjects();
  }

  // 🚀 Unificación de paginación interactiva con la tabla reactiva
  onPageChange(newPage: number): void {
    this.currentPage.set(newPage);
    this.loadProjects();
  }

  openCreateModal(): void {
    this.selectedProject.set(null);
    this.showProjectModal.set(true);
  }

  openEditModal(project: Project): void {
    this.selectedProject.set(project);
    this.showProjectModal.set(true);
  }

  closeProjectModal(): void {
    this.showProjectModal.set(false);
    this.selectedProject.set(null);
  }

  onProjectSaved(): void {
    this.closeProjectModal();
    this.currentPage.set(1);
    this.loadProjects();
  }

  async toggleProjectStatus(project: Project): Promise<void> {
    const confirmed = await this.confirm.ask({
      title: '¿Cambiar estado del proyecto?',
      message: `¿Estás seguro de que deseas ${project.is_active ? 'desactivar' : 'activar'} el proyecto "${project.title}"?`,
      btnOkText: 'Sí',
      btnCancelText: 'No'
    });

    if (!confirmed) return;

    this.projectService.toggleStatus(project.id, !project.is_active).subscribe({
      next: () => {
        this.loadProjects();
      },
      error: (err) => {
        console.error('❌ Error actualizando estado del proyecto:', err);
      }
    });
  }
}