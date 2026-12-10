import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { AuthService, User } from './auth.service';

const user: User = {
  id: 1,
  name: 'Alice',
  email: 'alice@example.com',
  role: 'lead',
  createdAt: '2026-12-10T10:00:00.000Z',
};

describe('AuthService', () => {
  let http: HttpTestingController;

  function setup(storedToken?: string): AuthService {
    localStorage.clear();
    if (storedToken) {
      localStorage.setItem('fairshare.token', storedToken);
    }
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
    return TestBed.inject(AuthService);
  }

  afterEach(() => {
    http.verify();
    localStorage.clear();
  });

  it('login stocke le jeton et l’utilisateur', () => {
    const service = setup();

    service.login({ email: user.email, password: 'secret123' }).subscribe();
    const req = http.expectOne('/api/auth/login');
    expect(req.request.method).toBe('POST');
    req.flush({ token: 'jwt-1', user });

    expect(service.token()).toBe('jwt-1');
    expect(localStorage.getItem('fairshare.token')).toBe('jwt-1');
    expect(service.currentUser()).toEqual(user);
    expect(service.isLoggedIn()).toBe(true);
    expect(service.role()).toBe('lead');
  });

  it('register envoie le corps complet et ouvre la session', () => {
    const service = setup();
    const input = { name: 'Alice', email: user.email, password: 'secret123', role: 'lead' as const };

    service.register(input).subscribe();
    const req = http.expectOne('/api/auth/register');
    expect(req.request.body).toEqual(input);
    req.flush({ token: 'jwt-2', user }, { status: 201, statusText: 'Created' });

    expect(service.isLoggedIn()).toBe(true);
    expect(service.token()).toBe('jwt-2');
  });

  it('logout efface la session', () => {
    const service = setup();
    service.login({ email: user.email, password: 'secret123' }).subscribe();
    http.expectOne('/api/auth/login').flush({ token: 'jwt-1', user });

    service.logout();

    expect(service.token()).toBeNull();
    expect(service.currentUser()).toBeNull();
    expect(service.isLoggedIn()).toBe(false);
    expect(service.role()).toBeNull();
    expect(localStorage.getItem('fairshare.token')).toBeNull();
  });

  it('restoreSession ne fait aucun appel sans jeton', () => {
    const service = setup();

    service.restoreSession().subscribe();

    http.expectNone('/api/auth/me');
    expect(service.isLoggedIn()).toBe(false);
  });

  it('restoreSession recharge l’utilisateur avec le jeton stocké', () => {
    const service = setup('jwt-stored');

    service.restoreSession().subscribe();
    http.expectOne('/api/auth/me').flush(user);

    expect(service.currentUser()).toEqual(user);
    expect(service.token()).toBe('jwt-stored');
  });

  it('restoreSession efface le jeton sur un 401', () => {
    const service = setup('jwt-expired');

    service.restoreSession().subscribe();
    http.expectOne('/api/auth/me').flush(null, { status: 401, statusText: 'Unauthorized' });

    expect(service.token()).toBeNull();
    expect(localStorage.getItem('fairshare.token')).toBeNull();
    expect(service.isLoggedIn()).toBe(false);
  });
});
