import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterOutlet, RouterLink } from '@angular/router';
import { AuthService } from './Auth/auth.service';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, NgIf],
  template: `
    <nav class="navbar navbar-dark bg-dark px-3">
      <a *ngIf="auth.isLoggedIn()" class="navbar-brand" routerLink="/home">Home</a> |
      <a *ngIf="auth.isLoggedIn()"  class="navbar-brand" (click)="logout()" routerLink="/login">Logout</a>
      <a *ngIf="auth.isLoggedIn() && router.url == '/login'" 
         class="navbar-brand" routerLink="/login">
         Login
      </a>
    </nav>
    <router-outlet></router-outlet>
  `
})
export class AppComponent {
  constructor(
    public auth: AuthService,
    public router: Router 
  ) {}

  logout() {
    this.auth.logout();
  }
}
