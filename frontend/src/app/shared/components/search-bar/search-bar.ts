import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Input as CustomInput } from '../../ui/input/input'
import { Button as CustomButton } from '../../ui/button/button'; // 🚀 Ajusta la ruta a tu app-button
import { SearchBarClasses } from './search-bar.classes';
import { UiClasses } from '../../../../theme';

@Component({
  selector: 'app-search-bar',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, CustomInput, CustomButton],
  templateUrl: './search-bar.html'
})
export class SearchBar implements OnInit {
  @Input() placeholder = 'Buscar...';
  @Input() initialValue = '';
  @Input() disabled = false;

  // 🚀 Evento independiente que despacha el término hacia la vista contenedora
  @Output() search = new EventEmitter<string>();

  theme = SearchBarClasses;
  ui = UiClasses;

  // Instancia de control reactivo para manejar tu app-input
  searchControl = new FormControl('');

  ngOnInit(): void {
    if (this.initialValue) {
      this.searchControl.setValue(this.initialValue);
    }
    if (this.disabled) {
      this.searchControl.disable();
    }
  }

  // Ejecuta la emisión hacia el componente padre
  onSearchSubmit(): void {
    const term = this.searchControl.value?.trim() ?? '';
    this.search.emit(term);
  }

  // Detecta si el usuario borró todo el texto de golpe para resetear la búsqueda automáticamente
  onValueChange(): void {
    if (!this.searchControl.value) {
      this.search.emit('');
    }
  }
}