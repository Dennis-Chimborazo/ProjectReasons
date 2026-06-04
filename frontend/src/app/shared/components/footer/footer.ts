import { Component } from '@angular/core';
import { FooterClasses } from './footer.classes';

@Component({
  selector: 'app-footer',
  imports: [],
  templateUrl: './footer.html',
})
export class Footer {
  theme = FooterClasses;
}