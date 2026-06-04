import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReasonsPublicService } from './reasons-public.service';
import { GroupInformation } from './reasons-public.interface';
import { PageHomeClasses } from './page-home.classes';
import { buildImagePath } from '../../core/utils/buildPathImage.utils'; // Ajusta la ruta real de tu helper

@Component({
  selector: 'app-page-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './page-home.html',
})
export class PageHome implements OnInit {
  theme = PageHomeClasses;
  
  // Guardamos la información del grupo reactivamente
  groupData = signal<GroupInformation | null>(null);
  isLoading = signal<boolean>(true);

  constructor(private readonly reasonsService: ReasonsPublicService) {}

  ngOnInit(): void {
    this.reasonsService.getPublicInformation().subscribe({
      next: (response) => {
        if (response?.informations?.length > 0) {
          // Tomamos la primera entidad del arreglo tal como lo envía el backend
          this.groupData.set(response.informations[0]);
        }
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('Error cargando los datos del backend:', err);
        this.isLoading.set(false);
      }
    });
  }

  /**
   * Pasa la imagen relativa por la función utilitaria global
   */
  getHeroImage(path: string | undefined): string {
    return buildImagePath(path);
  }
}