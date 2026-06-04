import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SelectClasses } from './select.classes';

export interface SelectOption {
  value: any;
  label: string;
}

@Component({
  selector: 'app-select',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './select.html',
})
export class CustomSelect {
  theme = SelectClasses;

  @Input() label?: string;
  @Input() placeholder: string = 'Seleccione una opción';
  @Input() options: SelectOption[] = [];
  @Input() selectedValue: any = '';
  @Input() disabled: boolean = false;

  // Emite el valor seleccionado al componente padre
  @Output() valueChange = new EventEmitter<any>();

  onValueChange(event: Event): void {
    const target = event.target as HTMLSelectElement;
    this.selectedValue = target.value;
    this.valueChange.emit(this.selectedValue);
  }
}