import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { AuthService } from '../../core/auth/auth.service';
import { RoleEnum } from '../../core/auth/models/role.enum';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
  ],
  templateUrl: './login.component.html',
})
export class LoginComponent {
  email = '';
  password = '';
  error = '';

  constructor(
    private auth: AuthService,
    private router: Router,
  ) {}

  login() {
    this.error = '';

    this.auth.login(this.email, this.password).subscribe({
      next: () => {
        const user = this.auth.getUser();
        if (!user) {
          this.error = 'Error al iniciar sesión';
          return;
        }
        this.redirectByRole(user.role);
      },
      error: () => {
        this.error = 'Credenciales inválidas';
      },
    });
  }

  private redirectByRole(role: RoleEnum) {
    const routes: Record<RoleEnum, string> = {
      OWNER: '/owner',
      CASHIER: '/cashier',
      WAITER: '/waiter',
      CHEF: '/chef',
      WAREHOUSE: '/warehouse',
    };

    this.router.navigate([routes[role]]);
  }
}
