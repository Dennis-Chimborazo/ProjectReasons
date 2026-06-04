import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ButtonClasses, ButtonPurpose } from './button.classes';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
type ButtonType = 'button' | 'submit' | 'reset';

@Component({
  selector: 'app-button',
  standalone: true,
  imports: [],
  templateUrl: './button.html',
})
export class Button {
  @Input() text = '';
  @Input() type: ButtonType = 'button';
  @Input() variant: ButtonVariant = 'primary';
  @Input() disabled = false;
  @Input() fullWidth = false;
  
  // 🚀 Nuevo Input para llamarlo por su propósito semántico directo
  @Input() purpose: ButtonPurpose | null = null;

  @Output() pressed = new EventEmitter<void>();

  get buttonClass(): string {
    // 1. Tomar la base estructural
    let finalClass = ButtonClasses.base;

    // 2. Si se definió un propósito ('add', 'cancel', etc), tiene prioridad máxima
    if (this.purpose) {
      finalClass += ` ${ButtonClasses.purposes[this.purpose]}`;
    } else {
      // Si no, recurre a las variantes genéricas de siempre
      finalClass += ` ${ButtonClasses.variants[this.variant]}`;
    }

    // 3. Evaluar ancho completo
    if (this.fullWidth) {
      finalClass += ' w-full';
    }

    return finalClass;
  }

 onClick(event: Event): void {
  // Evita que el botón dispare eventos de submit accidentales si su type es 'button'
  if (this.type === 'button') {
    event.preventDefault();
  }
  
  if (!this.disabled) {
    this.pressed.emit();
  }
}
}