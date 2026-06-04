import {
  Component,
  Input,
  Output,
  EventEmitter,
  ContentChild,
  TemplateRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { TableClasses, TableColumn } from './table.classes';

@Component({
  selector: 'app-table',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './table.html'
})
export class Table<T extends Record<string, any>> {
  theme = TableClasses;

  @Input({ required: true }) columns: TableColumn[] = [];
  @Input({ required: true }) data: T[] = [];
  @Input() isLoading = false;
  @Input() emptyMessage = 'No se encontraron registros disponibles.';

  @Input() currentPage = 1;
  @Input() totalPages = 1;
  @Input() totalItems = 0;
  @Input() startItemIndex = 0;
  @Input() endItemIndex = 0;

  /**
   * Activa botones por defecto en la columna actions.
   */
  @Input() showDefaultActions = false;

  /**
   * Textos personalizables según el módulo.
   */
  @Input() editTitle = 'Editar registro';
  @Input() activateTitle = 'Activar registro';
  @Input() deactivateTitle = 'Desactivar registro';

  @Output() pageChanged = new EventEmitter<number>();

  /**
   * Eventos para acciones por defecto.
   */
  @Output() editClicked = new EventEmitter<T>();
  @Output() statusClicked = new EventEmitter<T>();

  @ContentChild('cellTmpl') cellTmpl?: TemplateRef<any>;

  onPrevPage(): void {
    if (this.currentPage > 1) {
      this.pageChanged.emit(this.currentPage - 1);
    }
  }

  onNextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.pageChanged.emit(this.currentPage + 1);
    }
  }

  onEdit(row: T): void {
    this.editClicked.emit(row);
  }

  onToggleStatus(row: T): void {
    this.statusClicked.emit(row);
  }

  getStatusTitle(row: T): string {
    return row['is_active'] ? this.deactivateTitle : this.activateTitle;
  }

  getStatusButtonClass(row: T): string {
    return row['is_active']
      ? this.theme.btnActionDeactivate
      : this.theme.btnActionActivate;
  }

  getStatusIconClass(row: T): string {
    return row['is_active']
      ? `${this.theme.icon} ${this.theme.iconCancel}`
      : `${this.theme.icon} ${this.theme.iconActivate}`;
  }
}