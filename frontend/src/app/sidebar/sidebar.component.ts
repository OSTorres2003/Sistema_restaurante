import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { AuthService } from '../core/auth/auth.service';
import { RoleEnum } from '../core/auth/models/role.enum';

interface MenuItem {
  label: string;
  icon: string;
  route: string;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './sidebar.component.html',
})
export class SidebarComponent implements OnInit {
  menu: MenuItem[] = [];

  constructor(private readonly auth: AuthService) {}

  ngOnInit(): void {
    const user = this.auth.getUser();
    if (!user) return;

    this.menu = this.buildMenuByRole(user.role);
  }

  private buildMenuByRole(role: RoleEnum): MenuItem[] {
    switch (role) {
      case RoleEnum.OWNER:
        return [
          { label: 'Dashboard', icon: '📊', route: '/owner' },
          { label: 'Reportes', icon: '📈', route: '/owner/reports' },
          { label: 'Inventario', icon: '📦', route: '/owner/inventory' },
          { label: 'Usuarios', icon: '👥', route: '/owner/users' },
          { label: 'Auditoría', icon: '🕵️', route: '/owner/audit' },
        ];

      case RoleEnum.CASHIER:
        return [
          { label: 'Caja', icon: '💵', route: '/cashier' },
          { label: 'Pagos', icon: '💳', route: '/cashier/payments' },
        ];

      case RoleEnum.WAITER:
        return [
          { label: 'Mesas', icon: '🍽️', route: '/waiter' },
          { label: 'Pedidos', icon: '📝', route: '/waiter/orders' },
        ];

      case RoleEnum.CHEF:
        return [
          { label: 'Cocina', icon: '👨‍🍳', route: '/chef' },
        ];

      case RoleEnum.WAREHOUSE:
        return [
          { label: 'Inventario', icon: '📦', route: '/warehouse' },
        ];

      default:
        return [];
    }
  }
}
