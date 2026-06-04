import { Component } from '@angular/core';
import { Navbar } from '../../shared/components/navbar/navbar';
import { Footer } from '../../shared/components/footer/footer';
import { RouterOutlet } from '@angular/router';

import { MainLayoutClasses } from './main-layout.classes';

@Component({
  selector: 'app-main-layout',
  imports: [
    Navbar,
    Footer,
    RouterOutlet
  ],
  templateUrl: './main-layout.html',
})
export class MainLayout {
  theme = MainLayoutClasses;
}