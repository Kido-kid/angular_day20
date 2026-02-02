import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, Router } from '@angular/router';
import { AuthService } from '../auth.service';

@Injectable({ providedIn: 'root' })
export class RoleGuard implements CanActivate {
  constructor(private authService: AuthService, private router: Router) {}

  async canActivate(route: ActivatedRouteSnapshot): Promise<boolean> {
    const expectedRole = route.data['role'];
    const user = await this.authService.getCurrentUser();

    if (user && user.role === expectedRole) {
      return true;
    }

    // Redirect if role mismatch
    this.router.navigate(['/login']);
    return false;
  }
}
