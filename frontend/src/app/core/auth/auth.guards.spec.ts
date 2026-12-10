import { TestBed } from '@angular/core/testing';
import { ActivatedRouteSnapshot, RouterStateSnapshot, Router, provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';

import { authGuard, guestGuard, roleGuard } from './auth.guards';
import { AuthService, Role, User } from './auth.service';

function userWithRole(role: Role): User {
  return { id: 1, name: 'Alice', email: 'alice@example.com', role, createdAt: '2026-12-10T10:00:00.000Z' };
}

describe('guards', () => {
  let auth: AuthService;
  let router: Router;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    });
    auth = TestBed.inject(AuthService);
    router = TestBed.inject(Router);
  });

  function run(guard: ReturnType<typeof roleGuard>): string | true {
    const result = TestBed.runInInjectionContext(() =>
      guard({} as ActivatedRouteSnapshot, {} as RouterStateSnapshot),
    );
    return result === true ? true : router.serializeUrl(result as ReturnType<Router['createUrlTree']>);
  }

  describe('authGuard', () => {
    it('redirige un visiteur vers /connexion', () => {
      expect(run(authGuard)).toBe('/connexion');
    });

    it('laisse passer un utilisateur connecté', () => {
      auth.currentUser.set(userWithRole('stakeholder'));
      expect(run(authGuard)).toBe(true);
    });
  });

  describe('guestGuard', () => {
    it('laisse passer un visiteur', () => {
      expect(run(guestGuard)).toBe(true);
    });

    it('redirige un utilisateur connecté vers /demandes', () => {
      auth.currentUser.set(userWithRole('lead'));
      expect(run(guestGuard)).toBe('/demandes');
    });
  });

  describe('roleGuard', () => {
    it('redirige un visiteur vers /connexion', () => {
      expect(run(roleGuard('lead'))).toBe('/connexion');
    });

    it('laisse passer le bon rôle', () => {
      auth.currentUser.set(userWithRole('lead'));
      expect(run(roleGuard('lead'))).toBe(true);
    });

    it('redirige un mauvais rôle vers /demandes', () => {
      auth.currentUser.set(userWithRole('stakeholder'));
      expect(run(roleGuard('lead'))).toBe('/demandes');
    });
  });
});
