import { Component, Input } from '@angular/core';
import { UiClasses } from '../../../../theme';

@Component({
  selector: 'app-label',
  imports: [],
  templateUrl: './label.html',
})
export class Label {
  @Input() text = '';
  @Input() forId = '';
  @Input() required = false;

  ui = UiClasses;
}