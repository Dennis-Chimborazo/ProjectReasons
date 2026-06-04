import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { ProjectPublicService } from '../projects/project.public.service';
import { ProjectsInfoClasses } from './projects-info.classes';
import { buildImagePath } from '../../../core/utils/buildPathImage.utils';
import { Project } from '../projects/project.interface';

@Component({
  selector: 'app-projects-info',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects-info.html',
})
export class ProjectsInfo implements OnInit {
  theme = ProjectsInfoClasses;

  projectData = signal<Project | null>(null);
  isLoading = signal<boolean>(true);

  constructor(
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly projectPublicService: ProjectPublicService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadProject(id);
    } else {
      this.goBack();
    }
  }

  loadProject(id: string): void {
    this.isLoading.set(true);
    this.projectPublicService.getById(id).subscribe({
      next: (project) => {
        if (project) {
          this.projectData.set(project);
        }
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('❌ Error obteniendo datos del proyecto:', err);
        this.isLoading.set(false);
        this.goBack();
      }
    });
  }

  getProjectImage(path: string | undefined): string {
    return buildImagePath(path);
  }

  goBack(): void {
    this.router.navigate(['/reasons/projects']);
  }
}