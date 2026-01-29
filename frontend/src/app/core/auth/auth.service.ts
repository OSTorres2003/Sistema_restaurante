import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs/operators';

import { TokenService } from './token.service';
import { User } from './models/user.model';
import { RoleEnum } from './models/role.enum';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private API = 'http://localhost:3000/auth';

  constructor(
    private http: HttpClient,
    private tokenService: TokenService,
  ) {}

  login(email: string, password: string) {
    return this.http
      .post<{ access_token: string }>(`${this.API}/login`, {
        email,
        password,
      })
      .pipe(
        tap(res => this.tokenService.set(res.access_token)),
      );
  }

  logout() {
    this.tokenService.clear();
  }

  getUser(): User | null {
    const payload = this.tokenService.decode();
    if (!payload) return null;

    return {
      user_id: payload.sub,
      email: payload.email,
      role: payload.role as RoleEnum,
      full_name: payload.full_name ?? '',
    };
  }

  isAuthenticated(): boolean {
    return !!this.tokenService.get();
  }

  hasRole(roles: RoleEnum[]): boolean {
    const user = this.getUser();
    return !!user && roles.includes(user.role);
  }
}
