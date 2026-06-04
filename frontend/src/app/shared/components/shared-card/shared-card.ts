import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ISharedCardData } from './shared-card.interface';
import { SharedCardClasses } from './shared-card.classes';
import { buildImagePath } from '../../../core/utils/buildPathImage.utils'; // Ajusta la ruta a tu helper

@Component({
  selector: 'app-shared-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './shared-card.html',
})
export class SharedCard {
  theme = SharedCardClasses;

  // Recibe la estructura de datos unificada
  data = input.required<ISharedCardData>();
  
  // Evento opcional por si deseas controlar el clic desde el padre
  cardClick = output<string>();

  getCardImage(path: string | undefined): string {
    return buildImagePath(path);
  }

  onHandledClick(): void {
    this.cardClick.emit(this.data().id);
  }
}