import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { MemberAdminService } from '../member-admin.service';
import { Member } from '../member-admin.interfaces';
import { MemberForm } from '../member-form/member-form';

import { ProjectContentClasses } from '../../admin-project/project-content/project-content.classes';
import { UiClasses } from '../../../../../theme';
import { ConfirmService } from '../../../../core/services/confirm/confirm.service';
import { Button } from '../../../../shared/ui/button/button';

import { Table } from '../../../../shared/components/table/table'; 
import { TableColumn } from '../../../../shared/components/table/table.classes';
import { CustomSelect, SelectOption } from '../../../../shared/components/select/select';

@Component({
  selector: 'app-member-content',
  standalone: true,
  imports: [
    CommonModule, 
    FormsModule, 
    MemberForm, 
    Button, 
    Table, 
    CustomSelect
  ],
  templateUrl: './member-content.html',
})
export class MemberContent implements OnInit {
  private readonly memberService = inject(MemberAdminService);
  private readonly confirm = inject(ConfirmService);

  theme = ProjectContentClasses;
  ui = UiClasses;

  columns: TableColumn[] = [
    { key: 'index', label: '#' },
    { key: 'fullname', label: 'Nombre Completo' },
    { key: 'email', label: 'Correo Electrónico' },
    { key: 'position', label: 'Cargo / Puesto' },
    { key: 'orcid_link', label: 'ORCID ID' },
    { key: 'networks', label: 'Redes Sociales' },
    { key: 'is_active', label: 'Estado' },
    { key: 'actions', label: 'Acciones', align: 'right' }
  ];

  statusOptions: SelectOption[] = [
    { value: 'true', label: 'Activos' },
    { value: 'false', label: 'Inactivos' }
  ];

  members = signal<Member[]>([]);
  totalItems = signal(0);
  totalPages = signal(1);

  currentPage = signal(1);
  pageSize = signal(10);

  search = signal('');
  statusFilter = signal('');

  showMemberModal = signal(false);
  selectedMember = signal<Member | null>(null);
  isLoading = signal(false);

  ngOnInit(): void {
    this.loadMembers();
  }

  startItemIndex = computed(() => {
    if (this.totalItems() === 0 || this.members().length === 0) return 0;

    return (this.currentPage() - 1) * this.pageSize() + 1;
  });

  endItemIndex = computed(() => {
    if (this.totalItems() === 0 || this.members().length === 0) return 0;

    return Math.min(
      this.currentPage() * this.pageSize(),
      this.totalItems()
    );
  });

  loadMembers(): void {
    this.isLoading.set(true);

    this.memberService
      .getAllAdmin(
        this.currentPage(),
        this.pageSize(),
        this.search(),
        this.statusFilter()
      )
      .subscribe({
        next: (response) => {
          this.members.set(response.members ?? []);
          this.totalItems.set(response.totalItems ?? 0);
          this.totalPages.set(response.totalPages ?? 1);
          this.isLoading.set(false);
        },

        error: (err) => {
          console.error('❌ Error cargando miembros:', err);

          this.members.set([]);
          this.totalItems.set(0);
          this.totalPages.set(1);
          this.isLoading.set(false);
        }
      });
  }

  onSearchChange(value: string): void {
    this.search.set(value);
    this.currentPage.set(1);
    this.loadMembers();
  }

  onStatusChange(value: any): void {
    this.statusFilter.set(value);
    this.currentPage.set(1);
    this.loadMembers();
  }

  onPageChange(newPage: number): void {
    this.currentPage.set(newPage);
    this.loadMembers();
  }

  openCreateModal(): void {
    this.selectedMember.set(null);
    this.showMemberModal.set(true);
  }

  openEditModal(member: Member): void {
    this.selectedMember.set(member);
    this.showMemberModal.set(true);
  }

  closeMemberModal(): void {
    this.showMemberModal.set(false);
    this.selectedMember.set(null);
  }

  onMemberSaved(): void {
    this.closeMemberModal();
    this.currentPage.set(1);
    this.loadMembers();
  }

  async toggleMemberStatus(member: Member): Promise<void> {
    const confirmed = await this.confirm.ask({
      title: '¿Cambiar estado del miembro?',
      message: `¿Estás seguro de que deseas ${member.is_active ? 'desactivar' : 'activar'} a ${member.name} ${member.lastname}?`,
      btnOkText: 'Sí',
      btnCancelText: 'no'
    });

    if (!confirmed) return;

    this.memberService.toggleStatus(member.id).subscribe({
      next: () => {
        this.loadMembers();
      },

      error: (err) => {
        console.error('❌ Error actualizando estado del miembro:', err);
      }
    });
  }
}