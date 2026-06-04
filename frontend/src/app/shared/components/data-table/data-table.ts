import {
  Component,
  Input,
  Output,
  EventEmitter,
  ContentChild,
  TemplateRef,
  ChangeDetectionStrategy
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { DataTableClasses } from './data-table.classes';

export interface TableColumn {
  key: string;
  label: string;
  custom?: boolean;
}

@Component({
  selector: 'app-data-table',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './data-table.html',
  changeDetection: ChangeDetectionStrategy.Default
})
export class DataTable {
  theme = DataTableClasses;

  @Input() data: any[] = [];
  @Input() columns: TableColumn[] = [];

  @Input() itemsPerPage = 10;
  @Input() totalItems = 0;
  @Input() currentPage = 1;

  @Output() pageChange = new EventEmitter<number>();

  @ContentChild('customCell', { static: false })
  customCellTemplate?: TemplateRef<any>;

  get safeData(): any[] {
    return Array.isArray(this.data) ? this.data : [];
  }

  get hasData(): boolean {
    return this.safeData.length > 0;
  }

  get totalPages(): number {
    if (!this.itemsPerPage || this.itemsPerPage <= 0) {
      return 1;
    }

    return Math.max(1, Math.ceil(this.totalItems / this.itemsPerPage));
  }

  get startItemIndex(): number {
    if (!this.totalItems || !this.hasData) {
      return 0;
    }

    return (this.currentPage - 1) * this.itemsPerPage + 1;
  }

  get endItemIndex(): number {
    if (!this.totalItems || !this.hasData) {
      return 0;
    }

    return Math.min(this.currentPage * this.itemsPerPage, this.totalItems);
  }

  goToPage(page: number): void {
    if (page < 1 || page > this.totalPages || page === this.currentPage) {
      return;
    }

    this.pageChange.emit(page);
  }

  prevPage(): void {
    this.goToPage(this.currentPage - 1);
  }

  nextPage(): void {
    this.goToPage(this.currentPage + 1);
  }
}