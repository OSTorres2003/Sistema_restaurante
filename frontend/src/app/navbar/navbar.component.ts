import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

import { AuthService } from '../core/auth/auth.service';
import { User } from '../core/auth/models/user.model';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <header class="h-16 bg-white shadow flex items-center justify-between px-6">
      <span class="font-semibold text-gray-700">
        Panel de control
      </span>

      <div class="flex items-center gap-4">
        <span class="text-sm text-gray-600">
          {{ user?.email }}
        </span>

        <button
          type="button"
          class="text-red-500 text-sm hover:underline"
          (click)="logout()"
        >
          Cerrar sesión
        </button>
      </div>
    </header>
  `,
})
export class NavbarComponent implements OnInit {
  user: User | null = null;

  constructor(
    private readonly auth: AuthService,
    private readonly router: Router,
  ) {}

  ngOnInit(): void {
    this.user = this.auth.getUser();
  }

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
