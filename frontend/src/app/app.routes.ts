import { Routes } from '@angular/router';
import { LoginComponent } from './features/auth/login.component';
import { LayoutComponent } from './layout/layout.component';

import { AuthGuard } from './core/guards/auth.guard';
import { RoleGuard } from './core/guards/role.guard';
import { RoleEnum } from './core/auth/models/role.enum';

import { OWNER_ROUTES } from './features/owner/owner.routes';

export const routes: Routes = [
  // LOGIN
  {
    path: 'login',
    component: LoginComponent,
  },

  // OWNER (usa layout)
  {
    path: '',
    component: LayoutComponent,
    canActivate: [AuthGuard],
    children: [
      {
        path: 'owner',
        canActivate: [RoleGuard],
        data: { roles: [RoleEnum.OWNER] },
        children: OWNER_ROUTES,
      },
    ],
  },

  // DEFAULT
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },

  // NOT FOUND
  {
    path: '**',
    redirectTo: 'login',
  },
];
