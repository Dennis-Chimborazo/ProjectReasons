import { Component, OnInit, OnDestroy, signal, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import {  ArticlePublicService } from './article.public.service'; // Ajusta la ruta a tu servicio
import { SharedCard } from '../../../shared/components/shared-card/shared-card'; 
import { ArticleClasses } from './article.classes';

@Component({
  selector: 'app-article',
  standalone: true,
  imports: [CommonModule, SharedCard],
  templateUrl: './article.html',
})
export class Article implements OnInit, OnDestroy {
  theme = ArticleClasses;
  
  // Manejo de estado con Signals
  articles = signal<any[]>([]);
  isLoading = signal<boolean>(false);
  currentPage = 1;
  totalPages = 1;

  // Elemento centinela para detectar el scroll al fondo
  @ViewChild('sentinel') sentinel!: ElementRef;
  private observer!: IntersectionObserver;

  constructor(
    private readonly articleApiService: ArticlePublicService,
    private readonly router: Router
  ) {}

  ngOnInit(): void {
    this.loadNextPage();
  }

  ngAfterViewInit(): void {
    // Configuramos el observador para detectar el fin de la pantalla
    this.observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !this.isLoading() && this.currentPage <= this.totalPages) {
        this.loadNextPage();
      }
    }, { rootMargin: '150px' });

    if (this.sentinel) {
      this.observer.observe(this.sentinel.nativeElement);
    }
  }

  loadNextPage(): void {
    if (this.isLoading()) return;
    
    this.isLoading.set(true);
    
    // Suponiendo que modificaste tu ReasonsPublicService para aceptar (page, limit)
    // Usando el ApiService base heredado: this.api.get('information/public', undefined, { page, limit })
    this.articleApiService.getAllPublic(this.currentPage, 10).subscribe({
      next: (res) => {
        if (res && res.articles) {
          this.articles.update(prev => [...prev, ...res.articles]);
          this.totalPages = res.totalPages;
          this.currentPage++;
        }
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('Error cargando artículos:', err);
        this.isLoading.set(false);
      }
    });
  }

  navigateToDetail(id: string): void {
    this.router.navigate(['/reasons/articles', id]);
  }

  ngOnDestroy(): void {
    if (this.observer) {
      this.observer.disconnect();
    }
  }
}