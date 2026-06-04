import { Component } from '@angular/core';
import { Auth } from '../../features/auth/auth';
import { AuthLayoutClasses } from './auth-layout.classes';

@Component({
  selector: 'app-auth-layout',
  imports: [Auth],
  templateUrl: './auth-layout.html',
})
export class AuthLayout {
  theme = AuthLayoutClasses;
}