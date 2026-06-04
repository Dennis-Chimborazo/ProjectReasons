import { Component, OnInit, OnDestroy, signal, ElementRef, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ProjectPublicService } from './project.public.service';
import { SharedCard } from '../../../shared/components/shared-card/shared-card'; // Tu componente de tarjeta
import { ProjectsClasses } from './projects.classes';
import { Project } from './project.interface';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, SharedCard],
  templateUrl: './projects.html',
})
export class Projects implements OnInit, AfterViewInit, OnDestroy {
  theme = ProjectsClasses;

  projects = signal<Project[]>([]);
  isLoading = signal<boolean>(false);
  currentPage = 1;
  totalPages = 1;

  @ViewChild('sentinel') sentinel!: ElementRef;
  private observer!: IntersectionObserver;

  constructor(
    private readonly projectPublicService: ProjectPublicService,
    private readonly router: Router
  ) {}

  ngOnInit(): void {
    this.loadNextPage();
  }

  ngAfterViewInit(): void {
    this.observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !this.isLoading() && this.currentPage <= this.totalPages) {
        this.loadNextPage();
      }
    }, { rootMargin: '200px' });

    if (this.sentinel) {
      this.observer.observe(this.sentinel.nativeElement);
    }
  }

  loadNextPage(): void {
    if (this.isLoading()) return;

    this.isLoading.set(true);

    this.projectPublicService.getAllPublic(this.currentPage, 10).subscribe({
      next: (res) => {
        if (res && res.projects) {
          this.projects.update(prev => [...prev, ...res.projects]);
          this.totalPages = res.totalPages;
          this.currentPage++;
        }
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('❌ Error cargando proyectos:', err);
        this.isLoading.set(false);
      }
    });
  }

  navigateToDetail(id: string): void {
    this.router.navigate(['/reasons/projects', id]);
  }

  ngOnDestroy(): void {
    if (this.observer) {
      this.observer.disconnect();
    }
  }
}