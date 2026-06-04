import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { ArticleAdminService } from '../article-admin.service';
import { Article } from '../article-admin.interfaces';
import { ArticleForm } from '../article-form/article-form';

import { ProjectContentClasses } from '../../admin-project/project-content/project-content.classes'; // Reutilizando tus clases
import { UiClasses } from '../../../../../theme';
import { ConfirmService } from '../../../../core/services/confirm/confirm.service';
import { Button } from '../../../../shared/ui/button/button';

import { Table } from '../../../../shared/components/table/table'; 
import { TableColumn } from '../../../../shared/components/table/table.classes';
import { CustomSelect, SelectOption } from '../../../../shared/components/select/select';

@Component({
  selector: 'app-admin-article',
  standalone: true,
  imports: [
    CommonModule, 
    FormsModule, 
    ArticleForm, 
    Button, 
    Table, 
    CustomSelect
  ],
  templateUrl: './article-content.html',
})
export class ArticleContent implements OnInit {
  private readonly articleService = inject(ArticleAdminService);
  private readonly confirm = inject(ConfirmService);

  theme = ProjectContentClasses; // Mapeo idéntico de estilos
  ui = UiClasses;

  columns: TableColumn[] = [
    { key: 'index', label: '#' },
    { key: 'title', label: 'Título del Artículo' },
    { key: 'members', label: 'Miembros / Autores' },
    { key: 'summary', label: 'Resumen' },
    { key: 'appointment', label: 'Cita / Nombramiento' },
    { key: 'is_active', label: 'Estado' },
    { key: 'actions', label: 'Acciones', align: 'right' }
  ];

  statusOptions: SelectOption[] = [
    { value: 'true', label: 'Activos' },
    { value: 'false', label: 'Inactivos' }
  ];

  articles = signal<Article[]>([]);
  totalItems = signal(0);
  totalPages = signal(1);

  currentPage = signal(1);
  pageSize = signal(10);

  search = signal('');
  statusFilter = signal('');

  showArticleModal = signal(false);
  selectedArticle = signal<Article | null>(null);
  isLoading = signal(false);

  ngOnInit(): void {
    this.loadArticles();
  }

  startItemIndex = computed(() => {
    if (this.totalItems() === 0 || this.articles().length === 0) return 0;
    return (this.currentPage() - 1) * this.pageSize() + 1;
  });

  endItemIndex = computed(() => {
    if (this.totalItems() === 0 || this.articles().length === 0) return 0;
    return Math.min(this.currentPage() * this.pageSize(), this.totalItems());
  });

  loadArticles(): void {
    this.isLoading.set(true);

    this.articleService
      .getAllAdmin(
        this.currentPage(),
        this.pageSize(),
        this.search(),
        this.statusFilter()
      )
      .subscribe({
        next: (response) => {
          this.articles.set(response.articles ?? []);
          this.totalItems.set(response.totalItems ?? 0);
          this.totalPages.set(response.totalPages ?? 1);
          this.isLoading.set(false);
        },
        error: (err) => {
          console.error('❌ Error cargando artículos:', err);
          this.articles.set([]);
          this.totalItems.set(0);
          this.totalPages.set(1);
          this.isLoading.set(false);
        }
      });
  }

  onSearchChange(value: string): void {
    this.search.set(value);
    this.currentPage.set(1);
    this.loadArticles();
  }

  onStatusChange(value: any): void {
    this.statusFilter.set(value);
    this.currentPage.set(1);
    this.loadArticles();
  }

  onPageChange(newPage: number): void {
    this.currentPage.set(newPage);
    this.loadArticles();
  }

  openCreateModal(): void {
    this.selectedArticle.set(null);
    this.showArticleModal.set(true);
  }

  openEditModal(article: Article): void {
    this.selectedArticle.set(article);
    this.showArticleModal.set(true);
  }

  closeArticleModal(): void {
    this.showArticleModal.set(false);
    this.selectedArticle.set(null);
  }

  onArticleSaved(): void {
    this.closeArticleModal();
    this.currentPage.set(1);
    this.loadArticles();
  }

  async toggleArticleStatus(article: Article): Promise<void> {
    const confirmed = await this.confirm.ask({
      title: '¿Cambiar estado del artículo?',
      message: `¿Estás seguro de que deseas ${article.is_active ? 'desactivar' : 'activar'} el artículo "${article.title}"?`,
      btnOkText: 'Sí, actualizar',
      btnCancelText: 'Cancelar'
    });

    if (!confirmed) return;

    this.articleService.toggleStatus(article.id).subscribe({
      next: () => {
        this.loadArticles();
      },
      error: (err) => {
        console.error('❌ Error actualizando estado del artículo:', err);
      }
    });
  }
}