import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { ContactAdminService } from '../contact-admin.service';
import { ContactMessage } from '../contact-admin.interfaces';
import { ContactForm } from '../contact-from/contact-from';

import { ProjectContentClasses } from '../../admin-project/project-content/project-content.classes'; // Reutilizando estilos de tablas comunes
import { UiClasses } from '../../../../../theme';
import { Table } from '../../../../shared/components/table/table';
import { TableColumn } from '../../../../shared/components/table/table.classes';
import { CustomSelect, SelectOption } from '../../../../shared/components/select/select';

@Component({
  selector: 'app-contact-content',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ContactForm,
    Table,
    CustomSelect
  ],
  templateUrl: './contact-content.html',
})
export class ContactContent implements OnInit {
  private readonly contactService = inject(ContactAdminService);

  theme = ProjectContentClasses;
  ui = UiClasses;

  columns: TableColumn[] = [
    { key: 'index', label: '#' },
    { key: 'name', label: 'Remitente' },
    { key: 'email', label: 'Correo Electrónico' },
    { key: 'messages', label: 'Mensaje' },
    { key: 'createdAt', label: 'Fecha de Envío' },
    { key: 'status', label: 'Estado' },
    { key: 'actions', label: 'Acciones', align: 'right' }
  ];

  statusOptions: SelectOption[] = [
    { value: 'pendiente', label: 'Pendientes' },
    { value: 'leído', label: 'Leídos' },
    { value: 'respondido', label: 'Respondidos' }
  ];

  messages = signal<ContactMessage[]>([]);
  totalItems = signal(0);
  totalPages = signal(1);

  currentPage = signal(1);
  pageSize = signal(10);

  search = signal('');
  statusFilter = signal('');

  showFormModal = signal(false);
  selectedMessage = signal<ContactMessage | null>(null);
  isLoading = signal(false);

  ngOnInit(): void {
    this.loadMessages();
  }

  startItemIndex = computed(() => {
    if (this.totalItems() === 0 || this.messages().length === 0) return 0;
    return (this.currentPage() - 1) * this.pageSize() + 1;
  });

  endItemIndex = computed(() => {
    if (this.totalItems() === 0 || this.messages().length === 0) return 0;
    return Math.min(this.currentPage() * this.pageSize(), this.totalItems());
  });

  loadMessages(): void {
    this.isLoading.set(true);

    this.contactService
      .getAllAdmin(
        this.currentPage(),
        this.pageSize(),
        this.search(),
        this.statusFilter()
      )
      .subscribe({
        next: (response) => {
          this.messages.set(response.messages ?? []);
          this.totalItems.set(response.totalItems ?? 0);
          this.totalPages.set(response.totalPages ?? 1);
          this.isLoading.set(false);
        },
        error: (err) => {
          console.error('Error cargando buzón de contacto:', err);
          this.messages.set([]);
          this.totalItems.set(0);
          this.isLoading.set(false);
        }
      });
  }

  onSearchChange(value: string): void {
    this.search.set(value);
    this.currentPage.set(1);
    this.loadMessages();
  }

  onStatusChange(value: any): void {
    this.statusFilter.set(value);
    this.currentPage.set(1);
    this.loadMessages();
  }

  onPageChange(newPage: number): void {
    this.currentPage.set(newPage);
    this.loadMessages();
  }

  openReviewModal(message: ContactMessage): void {
    this.selectedMessage.set(message);
    this.showFormModal.set(true);

    // Si abren un mensaje pendiente, opcionalmente el backend/front hace un toggle rápido a 'leído'
    if (message.status === 'pendiente') {
      this.contactService.toggleStatus(message.id).subscribe({
        next: () => {
          // Actualizar estado localmente silencioso sin romper la experiencia del modal
          message.status = 'leído';
        }
      });
    }
  }

  closeFormModal(): void {
    this.showFormModal.set(false);
    this.selectedMessage.set(null);
  }

  onMessageUpdated(): void {
    this.closeFormModal();
    this.loadMessages();
  }

  getStatusBadgeClass(status: string): string {
    switch (status) {
      case 'respondido': return 'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200';
      case 'leído': return 'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-800 border border-blue-200';
      default: return 'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-800 border border-amber-200 animate-pulse';
    }
  }
}