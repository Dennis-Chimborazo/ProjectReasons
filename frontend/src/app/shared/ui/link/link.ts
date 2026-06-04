import { Component, EventEmitter, Input, Output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LinkClasses } from './link.classes';

@Component({
  selector: 'app-link',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './link.html',
})
export class Link {
  @Input() label = '';
  @Input() href = '';
  @Input() routerLinkValue = '';

  @Input() customClass = '';
  @Input() active = false;
  @Input() activeClass = '';

  // 🚀 Tu evento de salida personalizado
  @Output() clicked = new EventEmitter<void>();

  ui = LinkClasses;

  get finalClass(): string {
    const baseClass = `${this.ui.base} ${this.customClass}`;
    return this.active ? `${baseClass} ${this.activeClass}` : baseClass;
  }

  get isRouterLink(): boolean {
    return this.routerLinkValue.trim().length > 0;
  }

  // 🚀 Procesamos el click cancelando burbujeos extraños en el DOM
  handleClick(event: MouseEvent): void {
    if (!this.isRouterLink) {
      event.preventDefault(); // Evita que el href="#" limpie la página
    }
    event.stopPropagation(); // Evita que Alpine.js o contenedores padres dupliquen el evento
    
    this.clicked.emit();
  }
}