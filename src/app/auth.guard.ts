import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthCustomService } from './auth-custom.service';

export const authGuard: CanActivateFn = () => {
  const auth = inject(AuthCustomService);
  const router = inject(Router);

  if (!auth.isAuthenticated$.value) {
    router.navigate(['/login']);
    return false;
  }

  return true;
};

export const managerGuard: CanActivateFn = () => {
  const auth = inject(AuthCustomService);
  const router = inject(Router);

  if (!auth.isAuthenticated$.value) {
    router.navigate(['/login']);
    return false;
  }

  if (!auth.isManager()) {
    router.navigate(['/car-list']);
    return false;
  }

  return true;
};