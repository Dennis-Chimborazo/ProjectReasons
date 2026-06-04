import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { ArticleInfoClasses } from './article-info.classes';
import { buildImagePath } from '../../../core/utils/buildPathImage.utils';
import { ArticlePublicService } from '../article/article.public.service';
import { Article } from '../article/article.interface';

@Component({
  selector: 'app-article-info',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './article-info.html',
})
export class ArticleInfo implements OnInit {
  theme = ArticleInfoClasses;
  
  // Usamos el tipado correcto de la interfaz Article en lugar de 'any'
  articleData = signal<Article | null>(null);
  isLoading = signal<boolean>(true);

  constructor(
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly articlePublicService: ArticlePublicService // Nombre corregido y semántico
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadArticle(id);
    } else {
      this.goBack();
    }
  }

  loadArticle(id: string): void {
    this.isLoading.set(true);
    
    // Corregido a 'getById' que es el nombre real en tu servicio público
    this.articlePublicService.getById(id).subscribe({
      next: (article) => {
        if (article) {
          this.articleData.set(article);
        }
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('Error cargando el artículo:', err);
        this.isLoading.set(false);
        this.goBack(); // Opcional: regresar si el ID no existe
      }
    });
  }

  getArticleImage(path: string | undefined): string {
    return buildImagePath(path);
  }

  goBack(): void {
    this.router.navigate(['/reasons/articles']);
  }
}