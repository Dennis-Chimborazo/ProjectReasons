import { Component, Input, ChangeDetectorRef, OnChanges, SimpleChanges } from '@angular/core';
import { SpamClasses } from './spam.classes';

@Component({
  selector: 'app-spam',
  standalone: true,
  imports: [],
  templateUrl: './spam.html'
})
export class Spam implements OnChanges {
  @Input() visible = false;

  ui = SpamClasses;

  constructor(private readonly cdr: ChangeDetectorRef) {}

  // Este ciclo detecta cuando el padre cambia la visibilidad asíncronamente
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['visible']) {
      this.cdr.detectChanges();
    }
  }
}